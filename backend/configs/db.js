import mongoose from "mongoose";
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("Sucessfully mongoDB is connected 🥂");
  } catch (error) {
    console.error(`ERROR: ${error.message}`);
    process.exit(1);
  }
};
export default connectDB;
