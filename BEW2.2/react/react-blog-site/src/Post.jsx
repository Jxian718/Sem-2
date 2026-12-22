import Comment from "./Comment";

export default function Post({ title, author, content, comments }) {
  //console.log(props);
  return (
    <div>
      <h2>{title}</h2>
      <p>{author}</p>
      <p>{content}</p>
      {comments.map((comment, index) => (
        <Comment key={index} text={comment} />
      ))}
    </div>
  );
}
