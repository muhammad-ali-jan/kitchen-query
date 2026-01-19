const express=require("express")
const bcrypt=require("bcryptjs")
const User=require("../models/user")
const jwt=require("jsonwebtoken")

const router=express.Router()


router.post("/signup", async (req,res)=>{
    const {name, email, password}=req.body;
    const hashPassword=await bcrypt.hash(password,10);
    const user=await User.create({
        name,
        email,
        password:hashPassword
    });

    res.json({message:"User registered successfully"})

});

router.post("/login",async(req,res)=>{
    const{email, password}=req.body;
    console.log(email,password);
    
    const user=await User.findOne({email});

    if(!user) return res.status(400).json({message:"User not found"});

    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch) return res.status(400).json({message:"Invalid credentials"});
    const token=jwt.sign({id:user.id},"secretKey",{expiresIn:"1h"})
    res.json({token});

})

module.exports=router;