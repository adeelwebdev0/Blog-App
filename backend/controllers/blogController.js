import Blog from "../models/blogModel.js";
import { v2 as cloudinary } from "cloudinary";

const createBlog = async (req, res) => {
  if (!req.files || Object.keys(req.files).length === 0) {
    return res.status(400).json({ message: "user photo is required" });
  }

  const { blogImage } = req.files;

  const allowedFormats = ["image/jpeg", "image/png"];

  if (!allowedFormats.includes(blogImage.mimetype)) {
    return res.status(400).json({
      message: "Invalid photo format. Only jpeg and png are allowed",
    });
  }

  try {
    const { title, category, about } = req.body;

    if (!title || !category || !about || !blogImage) {
      return res
        .status(400)
        .json({ message: "title & category and about are required" });
    }

    const adminName = req?.user?.name;
    const adminPhoto = req?.user?.photo;
    const createdBy = req?.user?._id;
    // const role = req.user.role;

    const cloudinaryResponse = await cloudinary.uploader.upload(
      blogImage.tempFilePath,
    );

    if (!cloudinaryResponse || cloudinaryResponse.error) {
      return res.status(500).json({ message: "Image upload failed" });
    }

    const blogData = {
      title,
      category,
      about,
      adminName,
      adminPhoto,
      createdBy,
      //   role,
      blogImage: {
        public_id: cloudinaryResponse.public_id,
        url: cloudinaryResponse.secure_url,
      },
    };

    const blog = await Blog.create(blogData);

    return res.status(201).json({
      message: "Blog created Successfully",
      blog,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "internal error occur in server",
    });
    console.log(error.message);
  }
};
const deleteBlog = async (req, res) => {
  const { id } = req.params;
  const blog = await Blog.findById(id);
  if (!blog) {
    return res.status(200).json({ message: "Blog delete successfully" });
  }
  await blog.deleteOne();
  res.status(200).json({ message: "Blog delete succesfully" });
};
const getAllBlogs = async (req, res) => {
  const allBlogs = await Blog.find();
  res.status(200).json(allBlogs);
};

const getSingleBlog = async(req,res)=>{
  
}


export { createBlog, deleteBlog, getAllBlogs };
