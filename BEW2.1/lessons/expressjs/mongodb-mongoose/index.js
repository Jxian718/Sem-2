const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
  .connect(
    "mongodb+srv://jinxian26t_db_user:2iZywWZGiv87vQT1@b19-jinxian.dureo5u.mongodb.net/mongoose-blog",
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

//   async function - Create a new blog object imported from model
// article - create a new blog
const saveNewBlog = async () => {
  const article = new Blog({
    title: "Awesome Post!",
    slug: "awesome-post",
    published: true,
    author: "Test author",
    content: "This is the best post ever",
    tags: ["featured", "announcement"],
  });
  await article.save();
};

const getAllBlogs = async () => {
  const allArticles = await Blog.find({});
  console.log(allArticles);
};
const getOneBlogs = async () => {
  const firstArticle = await Blog.findOne({});
  console.log(firstArticle);
};
const getOneBlogsById = async () => {
  const article = await Blog.findById("6b1a164fe92732879904d2ea");
  console.log(article);
};

const updateBlogById = async () => {
  const article = await Blog.findById("6b1a13d1de16e16fc7304449");
  article.title = "The Most Awesome Post ever!!";
  article.save();
  console.log(article);
};
updateBlogById();

const deleteBlog = async () => {
  const article = await Blog.findByIdAndDelete("6b1a164fe92732879904d2ea");
  console.log(article);
};

const deleteManyBlogs = async () => {
  const deletedBlogs = await Blog.deleteMany({ title: "Awesome Post!" });
  console.log(deletedBlogs);
};

const createErrorBlog = async () => {
  const errorBlog = new Blog({
    // title: "ABC123",
    slug: "This-IsA-New-Post",
    author: "Morgan Freeman",
  });
  await errorBlog.save();
  console.log(errorBlog);
};

// getAllBlogs()

// createErrorBlog()

saveNewBlog();
