import Item  from "../model/db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
export default async function insertUser(req,res){
    try{
    const {fullName,userName,gender,contact,email,password} = req.body;
    const userNameExists = await Item.findOne({userName});
    const emailExists = await Item.findOne({email});
    const contactExists = await Item.findOne({contact});
    if(userNameExists){
        return res.status(400).json({message:"UserName already exists Please Select another one"});
    };
    if(emailExists){
        return res.status(400).json({message:"Email already exists please Select another one"});
    }
    if(contactExists){
       return res.status(400).json({message:"Phone Number already exists please Select another one"});
    }
    const document = new Item({fullName,userName,gender,contact,email,password});
    await document.save();
    res.status(201).json({
        message:"Successfully registered User",
        user:{
            id:document._id,
            name:document.userName,
            email:document.email
        }
    });  
}
catch(error){
    res.status(400).json({
        message:"Registration Failed",
        error:error.message,
    })
} 
}
export async function loginUser(req,res){
    try{
    const {email,password} = req.body;
    const user  = await Item.findOne({email});
    if(!user){
        return res.status(400).json({message:"Invalid Email or Password"});
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({message:"Invalid Email or Password"});
    }
    const token = jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    );
    res.status(200).json({
        message:"Login Successful",
        token,
        user:{
            id:user._id,
            name:user.userName,
            email:user.email
        }
    });
    }
    catch(error){
        res.status(500).json({message:"LogIn Failed",error:error.message});
    }
}