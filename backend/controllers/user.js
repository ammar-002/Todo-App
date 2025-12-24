import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import  jwt  from "jsonwebtoken";
export const Register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // console.log(req.body);
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        success: false,
        message: "User With This Email Exist Already",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10); // 10 --> Salt Number
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    return res.status(201).json({
      success: true,
      newUser,
      message: "User Created Successfully",
      
    });
  } catch (error) {
    console.log(error);
  }
};

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Something Is Missing",
      });
    }
    const user = await User.findOne({email});
    if (!user) {
      return res.status(400).json({
        status: false,
        message: "Incorrect Email",
      });
    }

    const isPassMatch = await bcrypt.compare(password, user.password);
    if (!isPassMatch) {
      return res.status(400).json({
        success: false,
        message: "Incorrect Password!",
      });
    };
// npm i cookie-parser
    const token =  jwt.sign({ userId: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    return res
      .status(200)
      .cookie("token", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000,sameSite:"strict" })
      .json({
        success: true,
        user,
        message: `Welcome Back ${user.name}`,
      });
  } catch (error) {
    console.log(error);
  }
};

export const logout = async (req,res)=>{
  try {
      return res.status(200).cookie("token","",{maxAge:0}).json({
        success:true,
        message:"Logout Successfully ",
      })
  } catch (error) {
    console.log(error)
    
  }
}