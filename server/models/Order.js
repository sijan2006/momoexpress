const { DataTypes, ENUM, DECIMAL } = require("sequelize");
const sequelize = require("../config/database");

const Order = sequelize.define("Order", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id:{
    type: DataTypes.INTEGER,
    allowNull: true,
    references:{
      model:"users",
      key:"id",
    },
  },
  guest_name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  order_type: {
    type: ENUM("DINEIN","HOMEDELIVERY"),
    allowNull: false,
  },
  delivery_address:{
    type:DataTypes.STRING,
    allowNull:true,
  },
  table_number: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  payment_method: {
    type: ENUM("CASH","ONLINE"),
    allowNull: false,
  },
  payment_status: {
    type: ENUM("PENDING","PAID"),
    allowNull: false,
  },
  order_status: {
    type: ENUM("PREPARING","COMPLETED","NEW"),
    allowNull: false,
  },
  order_amount:{
    type: DataTypes.DECIMAL(7,2),
    allowNull:false,
  }

}, {
  tableName: "orders",
  timestamps: true,
});

module.exports = Order;