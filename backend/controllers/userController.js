const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* REGISTER USER OR ADMIN */

exports.registerUser = async (req,res)=>{

try{

const {name,email,password,role} = req.body;

const existingUser = await User.findOne({email});

if(existingUser){
return res.status(400).json({message:"User already exists"});
}

const hashedPassword = await bcrypt.hash(password,10);

const user = new User({

name,
email,
password:hashedPassword,
role: role || "user"   // default user

});

await user.save();

res.status(201).json({
message:"Registration successful",
user:{
id:user._id,
name:user.name,
email:user.email,
role:user.role
}
});

}catch(error){

res.status(500).json({message:error.message});

}

};

/* Login User */

exports.loginUser = async (req,res)=>{

try{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user){
return res.status(400).json({message:"Invalid credentials"});
}

const isMatch = await bcrypt.compare(password,user.password);

if(!isMatch){
return res.status(400).json({message:"Invalid credentials"});
}

const token = jwt.sign(
{id:user._id,role:user.role},
"SECRET_KEY",
{expiresIn:"1d"}
);

res.json({
message:"Login successful",
token,
user:{
id:user._id,
name:user.name,
email:user.email,
role:user.role
}
});

}catch(error){

res.status(500).json({message:error.message});

}

};

/* 🔥 Get ALL users */
exports.getAllUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    res.json(users);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* user profile */


exports.getProfile = async (req,res)=>{

try{

// temporary test user
const user = await User.findOne();

res.json(user);

}catch(err){

res.status(500).json({message:"Server error"});

}

};

/* Get Users */
exports.getUserById = async (req,res)=>{

try{

const user = await User.findById(req.params.id);

if(!user){
return res.status(404).json({message:"User not found"});
}

res.json(user);

}catch(err){

res.status(500).json({message:"Server error"});

}

};

