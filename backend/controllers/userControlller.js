import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import { v2 as cloudinary } from "cloudinary";
import createTokenAndSaveCookies from "../utils/authToken.js";
const registeration = async (req, res) => {
  if (!req.files || Object.keys(req.files).length === 0) {
    return res.status(400).json({ message: "user photo is required" });
  }
  const { photo } = req.files;

  // console.log(photo.name);
  // console.log(photo.mimetype);
  const allowedFormats = ["image/jpeg", "image/png"];
  if (!allowedFormats.includes(photo.mimetype)) {
    return res.status(400).json({
      message: "Invalid photo format. Only jpeg and png are allowed",
    });
  }
  try {
    const { name, email, password, phone, education, role } = req.body;
    if (!name || !email || !password || !phone || !education || !role || !photo) {
      return res.status(400).json({ message: "All field are required" });
    }
    const userExist = await User.findOne({ email });
    const cloudinaryResponse = await cloudinary.uploader.upload(
      photo.tempFilePath,
    );
    if (!cloudinaryResponse || cloudinaryResponse.error) {
      console.log(cloudinaryResponse.error);
    }
    if (userExist) {
      return res.status(400).json({ message: "User is already exist" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      education,
      role,
      photo: {
        public_id: cloudinaryResponse.public_id,
        url: cloudinaryResponse.url,
      },
    });
    await newUser.save();
    if (newUser) {
      const token = await createTokenAndSaveCookies(newUser._id, res);
      console.log(
        "REgister:",

        token,
      );
      return res.status(201).json({
        message: "User created Succesfully",
        newUser,
        token,
      });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "internal error occur in server",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Please fill required fields",
      });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(400).json({
        message: "Invalid email and password",
      });
    }

    if (!user.password) {
      return res.status(400).json({
        message: "User password is missing",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email and password",
      });
    }

    if (user.role !== role) {
      return res.status(403).json({
        message: `Given role ${role} is not found`,
      });
    }

    const token = await createTokenAndSaveCookies(user._id, res);
    console.log("Login token:", token);
    res.status(200).json({
      message: "User logged in successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token: token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
const logout = async (req, res) => {
  try {
    res.clearCookie("jwt", {
      httpOnly: true,
    });
    res.status(200).json({ message: "User logout successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
const getMyProfile = async (req, res) => {
  const user = await req.user;
  res.status(200).json({ user });
};
const getAdmins = async (req, res) => {
  const admins = await User.find({ role: "admin" });
  res.status(200).json({ admins });
};
export { registeration, login, logout, getMyProfile, getAdmins };
