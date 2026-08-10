const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const OrderItem = require("../models/OrderItem");
const MenuItem = require("../models/MenuItem");
const sequelize = require("../config/database");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/", async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { order_type, table_number, delivery_address, payment_method, items, guest_name } = req.body;

    let userId = null;

    // ✅ Check for token
    const authHeader = req.headers.authorization;

    if (authHeader) {
      try {
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        userId = decoded.id;
      } catch (err) {
        return res.status(401).json({ error: "Invalid token" });
      }
    }

    // ✅ Rule: Delivery requires login
    if (order_type === "HOMEDELIVERY" && !userId) {
      return res.status(401).json({ error: "Login required for delivery orders" });
    }

    // ✅ Rule: Dine-in requires guest name
    if (order_type === "DINEIN" && !guest_name) {
      return res.status(400).json({ error: "Guest name required for dine-in" });
    }

    let totalAmount = 0;

    const order = await Order.create({
      user_id: userId,
      guest_name: order_type === "DINEIN" ? guest_name : null,
      order_type,
      table_number: order_type === "DINEIN" ? table_number : null,
      delivery_address: order_type === "HOMEDELIVERY" ? delivery_address : null,
      payment_method,
      payment_status: "pending",
      order_status: "new",
      order_amount: 0,
    }, { transaction: t });

    for (const item of items) {
      const menuItem = await MenuItem.findByPk(item.menu_item_id, { transaction: t });

      if (!menuItem) {
        throw new Error(`Menu item ${item.menu_item_id} not found`);
      }

      totalAmount += menuItem.price * item.quantity;

      await OrderItem.create({
        order_id: order.id,
        menu_item_id: menuItem.id,
        quantity: item.quantity,
        price_at_time: menuItem.price,
      }, { transaction: t });
    }

    await order.update({ order_amount: totalAmount }, { transaction: t });

    await t.commit();

    res.status(201).json(order);

  } catch (error) {
    await t.rollback();
    console.error("ORDER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ error: "Login required" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const userId = decoded.id;
    const role = decoded.role;
    console.log("Decoded userId:", userId);
console.log("Decoded role:", role);

    let whereCondition = {};

    const { Op } = require("sequelize");

    if (role === "CUSTOMER") {
      whereCondition.user_id = userId;
      whereCondition.order_status = {
        [Op.ne]: "COMPLETED"
      };
    }

    const orders = await Order.findAll({
      where: whereCondition,
      include: [
        {
          model: OrderItem,
          include: [MenuItem]
        },
        {
          model: User
        }
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(orders);

  } catch (error) {
    console.error("GET ORDERS ERROR:", error);
    res.status(401).json({ error: "Invalid or expired token" });
  }
});


router.patch("/:id/status", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ error: "Admin token required" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "ADMIN") {
      return res.status(403).json({ error: "Forbidden" });
    }

    const { status } = req.body;

    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    order.order_status = status;
    await order.save();

    res.json(order);

  } catch (error) {
    console.error("STATUS UPDATE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});



module.exports = router;