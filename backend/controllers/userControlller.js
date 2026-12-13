import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import { v2 as cloudinary } from "cloudinary";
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
    if ((!name, !email, !password, !phone, !education, !role, !photo)) {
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
      return res.status(201).json({
        message: "User created Succesfully",
        newUser,
      });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "internal error occur in server",
    });
  }
};
const login = async (req, res) => {};
export { registeration, login };
