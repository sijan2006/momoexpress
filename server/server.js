const express = require("express");
const cors = require("cors");
require("dotenv").config();


// Import models BEFORE sync
require("./models/Admin");
require("./models/MenuItem");
require("./models/Order");
require("./models/OrderItem");
require("./models/User");
require("./routes/AuthRoutes");

const sequelize = require("./config/database");
const OrderItem = require("./models/OrderItem");
const MenuItem = require("./models/MenuItem");
const Order = require("./models/Order");
const User=require("./models/User");
const AuthRoutes=require("./routes/AuthRoutes");





const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running...");
});

User.hasMany(Order,{
  foreignKey:"user_id",
});
Order.belongsTo(User,{
  foreignKey:"user_id",
});
Order.hasMany(OrderItem, {
  foreignKey: "order_id",
  onDelete: "CASCADE",
});
OrderItem.belongsTo(Order, {
  foreignKey: "order_id",
});
MenuItem.hasMany(OrderItem, {
  foreignKey: "menu_item_id",
});
OrderItem.belongsTo(MenuItem,{
  foreignKey:"menu_item_id",
});


sequelize.sync({ alter:true })
  .then(() => console.log("Tables synced ✅"))
  .catch(err => console.error("Sync error:", err));

const PORT = process.env.PORT || 5000;


const menuRoutes = require("./routes/MenuRoutes");
app.use("/menu", menuRoutes);
const OrderRoutes = require("./routes/OrderRoutes");
app.use("/orders", OrderRoutes);
app.use("/auth", AuthRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});