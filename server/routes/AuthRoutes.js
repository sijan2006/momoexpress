const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();
const User = require("../models/User");
const jwt=require("jsonwebtoken");




router.post("/register",async(req,res)=>{
    try {
        const {name,email,password,phone}=req.body;
        const existingUser=await User.findOne({where:{email}});
        if(existingUser){
            return res.status(400).json({error: "Email Already Exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);

        const user=await User.create({
            name,
            email,
            phone,
            passwordhash:hashedPassword,
            role:"customer",
        });
        res.status(201).json({message:"User created successfully"});
        
    } catch (error) {
        console.error("Register error",error);
        res.status(500).json({error:error.message});
        
    }
});


router.post("/login",async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user=await User.findOne({where:{email}});
        if(!user){
            return res.status(400).json({error: "Invalid Email or Password"});
        }
        const isMatched=await bcrypt.compare(password,user.passwordhash);
        if(!isMatched){
            return res.status(400).json({error: "Invalid Email or Password"});
        }
        const token=jwt.sign({
            id:user.id,
            role:user.role
        },
        process.env.JWT_SECRET,
        {expiresIn:"7d"}
        );
        res.json({
            token,
            user:{
                id:user.id,
                name:user.name,
                email:user.email,
                phone:user.phone,
                role:user.role
            }
        }); 
        
    } catch (error) {
        console.error("Login error error",error);
        res.status(500).json({error:error.message});
        
    }
});



module.exports=router