const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const OrderItem = sequelize.define("OrderItem", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  order_id:{
    type:DataTypes.INTEGER,
    allowNull:false,
    references:{
        model:"orders",
        key:"id",
        onDelete: "CASCADE"
     }
  }
,
menu_item_id:{
    type:DataTypes.INTEGER,
    allowNull:false,
    references:{
        model:"menu_items",
        key:"id",
     },
  }
,

 quantity:{
    type: DataTypes.INTEGER,
    allowNull:false,
 },
 price_at_time:{
    type: DataTypes.DECIMAL(7,2),
    allowNull:false,
  }


}, {
  tableName: "order_items",
  timestamps: true,
});

module.exports = OrderItem;