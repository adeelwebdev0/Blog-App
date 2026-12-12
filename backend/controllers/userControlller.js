import User from "../models/userModel.js";

const registeration = async (req, res) => {
  try {
    const { name, email, password, phone, education, role } = req.body;
    if ((!name, !email, !password, !phone, !education, !role)) {
      return res.status(400).json({ message: "All field are required" });
    }
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User is already exist" });
    }
    const newUser = new User({
      name,
      email,
      password,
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
export { registeration };
