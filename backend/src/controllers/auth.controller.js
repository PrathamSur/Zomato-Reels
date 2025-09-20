const userModel=require('../models/user.model');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const foodPartnerModel = require('../models/foodpartner.model');

async function register(req,res){
    // Take the details from the req body
    const {fullname,email,password}=req.body;

    // Check if the user already exists
    const isUserPresent=await userModel.findOne({email})

    if(isUserPresent){
        return res.status(400).json({message:"User already exists"});
    }

    // Hash the password before saving to the database
    const hashedPassword=await bcrypt.hash(password,10);
    const newUser=await userModel.create({
        fullname,
        email,
        password:hashedPassword
    });

    // Generate JWT token
    const token=jwt.sign({
        id:newUser._id,
    },process.env.JWT_SECRET);
    
    // Saving the toke in the cookie
    res.cookie("token",token);
    res.status(201).json({
        message:"User registered successfully",
        user:{
            id:newUser._id,
            fullname:newUser.fullname,
            email:newUser.email
        }});
}

async function loginUser(req,res){
    const {email,password}=req.body;

    const user =await userModel.findOne({email});
    if(!user){
        return res.status(400).json({message:"invaild Credentials"});
    }

    const isPasswordMatch=await bcrypt.compare(password,user.password);
    if(!isPasswordMatch){
        return res.status(400).json({message:"invaild Credentials"});
    }

    const token=jwt.sign({
        id:user._id,
    },process.env.JWT_SECRET);

    res.cookie("token",token);

    res.status(200).json({
        message:"Login Successful",
        user:{ 
            id:user._id,
            fullname:user.fullname,
            email:user.email
        }
    });
}

async function logoutUser(req,res){

    res.clearCookie("token");
    res.status(200).json({message:"Logout Successful"});
}

async function registerFoodPartner(req,res){
    // Take the details from the req body
    const {buisnessName,email,password,phone,address,contactName}=req.body;
    // Check if the user already exists
    const isUserPresent=await foodPartnerModel.findOne({email})

    if(isUserPresent){
        return res.status(400).json({message:"Food Partner already exists"});
    }
    // Hash the password before saving to the database
    const hashedPassword=await bcrypt.hash(password,10);
    const newFoodPartner=await foodPartnerModel.create({
        buisnessName,
        email,
        password:hashedPassword,
        phone,
        address,
        contactName
    });
    // Token generation and cookie after createion of food partner
    const token=jwt.sign({
        id:newFoodPartner._id,
    },process.env.JWT_SECRET);
    res.cookie("token",token);

    res.status(201).json({message:"Food Partner registered successfully",
        foodPartner:{
            id:newFoodPartner._id,
            name:newFoodPartner.buisnessName,
            email:newFoodPartner.email
        }});
}   

async function loginFoodPartner(req,res){
    const {email,password}=req.body;
    
    const foodPartner=await foodPartnerModel.findOne({
        email
    })

    if(!foodPartner){
        return res.status(400).json({message:"invalid Credentials"});
    }
    const isPasswordMatch=await bcrypt.compare(password,foodPartner.password);
    if(!isPasswordMatch){
        return res.status(400).json({message:"invalid Credentials"});
    }

    const token=jwt.sign({
        id:foodPartner._id,
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        message:"Logged in Successfully as food partner",
        foodPartner:{
            _id:foodPartner._id,
            email:foodPartner.email,
            name:foodPartner.name
        }
    })

}

async function logoutFoodPartner(req,res){

    res.clearCookie("token");
    res.status(200).json({message:"Logout Successful"});
    
}
module.exports={register,loginUser,logoutUser,registerFoodPartner,loginFoodPartner,logoutFoodPartner};