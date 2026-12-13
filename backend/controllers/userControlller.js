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
      const token = await createTokenAndSaveCookies(newUser._id, res);
      console.log(token);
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

    // 1. Check required fields
    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Please fill required fields",
      });
    }

    // 2. Find user by email
    const user = await User.findOne({ email }).select("+password");

    // 3. Check if user exists
    if (!user) {
      return res.status(400).json({
        message: "Invalid email and password",
      });
    }

    // 4. Check if password exists
    if (!user.password) {
      return res.status(400).json({
        message: "User password is missing",
      });
    }

    // 5. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email and password",
      });
    }

    // 6. Check role
    if (user.role !== role) {
      return res.status(403).json({
        message: `Given role ${role} is not found`,
      });
    }

    // 7. Generate token and save cookie
    const token = await createTokenAndSaveCookies(user._id, res);

    // 8. Send response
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

export { registeration, login };
