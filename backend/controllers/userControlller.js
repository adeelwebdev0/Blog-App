import bcrypt from "bcryptjs";
import User from "../models/userModel.js";

const registeration = async (req, res) => {
  if (!req.files || Obeject.keys(req.files).length === 0) {
    return res.status(400).json({ message: "user photo is required" });
  }
  const { photo } = req.files;
  const allowedFormats = ["jpeg", "png"];
  if (!allowedFormats.includes(photo.mimetype)) {
    return res.status(400).json({
      message: "Invalid photo format. Only jpeg and png are allowed",
    });
  }
  try {
    const { name, email, password, phone, education, role } = req.body;
    if ((!name, !email, !password, !phone, !education, !role)) {
      return res.status(400).json({ message: "All field are required" });
    }
    const userExist = await User.findOne({ email });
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
    });
    await newUser.save();
    if (newUser) {
      return res.status(201).json({
        message: "User created Succesfully",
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
