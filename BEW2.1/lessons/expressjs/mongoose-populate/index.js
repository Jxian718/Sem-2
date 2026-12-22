const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/Blog");
const Comment = require("./models/Comment");

const app = express();
const PORT = 3000;

const getAllBlog = async () => {
  const blogPost = await Blog.findById("6b21f0f23535238b3fe9ec6e");
  console.log(blogPost);
};

const saveNewBlogError = async () => {
  const newBlogWithError = new Blog({
    title: 123,
  });
  newBlogWithError
    .save()
    .then(() => console.log("Blog post saved!"))
    .catch((e) => console.log(e));
};

const findBlogWithError = async () => {
  try {
    const newBlogWithError = await Blog.findOne({
      title: "Non-Existent Article",
    });
    console.log(blogWithError);
  } catch (err) {
    console.log(err);
  }
};

mongoose
  .connect(
    "mongodb+srv://jinxian26t_db_user:2iZywWZGiv87vQT1@b19-jinxian.dureo5u.mongodb.net/mongoose_population",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, async () => {
      getAllBlog();
      saveNewBlogError();
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.log(e));
