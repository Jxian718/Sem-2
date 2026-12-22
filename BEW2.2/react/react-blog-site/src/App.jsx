import "./App.css";
import Header from "./Header.jsx";
import Post from "./Post.jsx";
import PostLists from "./PostList.jsx";

function App() {
  const posts = [
    {
      title: "My first Blog Post",
      author: "John Doe",
      content: "This is my first Blog Post!",
      comments: ["Great post!", "Thanks for sharing.", "You are the best."],
    },
    {
      title: "My second Blog Post",
      author: "Jane Doe",
      content: "This is my second Blog Post!",
      comments: ["Excellent post!", "Keep it Up.", "You are the amazing."],
    },
  ];
  return (
    <div className="App">
      <Header />
      <PostLists posts={posts} />
    </div>
  );
}

export default App;
