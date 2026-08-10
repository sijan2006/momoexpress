const {DataTypes}=require("sequelize");
const sequelize=require("../config/database");
const User=sequelize.define("User",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    phone:{
        type:DataTypes.STRING,
        allowNull:true,
    },
    passwordhash:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    role:{
        type:DataTypes.ENUM("ADMIN","CUSTOMER"),
        defaultValue:"CUSTOMER",
        allowNull:false,
    },
},
{
    tableName:"users",
    timestamps:true,
}
);

module.exports=User;