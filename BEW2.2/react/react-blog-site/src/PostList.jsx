import Post from "./Post";

export default function PostLists({ posts }) {
  return (
    <div>
      {posts.map((post, inedx) => (
        <Post key={inedx} {...post} />
      ))}
    </div>
  );
}
