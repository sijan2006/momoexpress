const express = require("express");
const router = express.Router();
const MenuItem = require("../models/MenuItem");

router.post("/", async (req, res) => {
  try {
    const { name_en, name_np, price, category, description, image_url } = req.body;

    const item = await MenuItem.create({
      name_en,
      name_np,
      price,
      category,
      description,
      image_url,
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader) {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (decoded.role === "ADMIN") {
        const items = await MenuItem.findAll();
        return res.json(items);
      }
    }

    const items = await MenuItem.findAll({
      where: { isavailable: true }
    });

    res.json(items);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


  const jwt = require("jsonwebtoken");

  router.patch("/:id/toggle", async (req, res) => {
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
  
      const menuItem = await MenuItem.findByPk(req.params.id);
  
      if (!menuItem) {
        return res.status(404).json({ error: "Menu item not found" });
      }
  
      menuItem.isavailable = !menuItem.isavailable;
      await menuItem.save();
  
      res.json(menuItem);
  
    } catch (error) {
      console.error("TOGGLE ERROR:", error);
      res.status(500).json({ error: error.message });
    }
  });

  router.patch("/:id", async (req, res) => {
    try {
      const menuItem = await MenuItem.findByPk(req.params.id);
  
      if (!menuItem) {
        return res.status(404).json({ error: "Menu item not found" });
      }
  
      await menuItem.update(req.body);
  
      res.json(menuItem);
    } catch (error) {
      console.error("UPDATE MENU ERROR:", error);
      res.status(500).json({ error: error.message });
    }
  });

module.exports = router;