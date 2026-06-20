import { usePosts } from "../context/PostContext";

const PostCard = ({ post }) => {
  const { removePost } = usePosts();

  return (
    <div className="post-card">
      <button
        className="close-button"
        onClick={() => removePost(post.id)}
        aria-label="Remove card"
      >
        &times;
      </button>

      <h3 className="post-title">{post.title}</h3>
      <p className="post-body">{post.body}</p>
    </div>
  );
};

export default PostCard;
