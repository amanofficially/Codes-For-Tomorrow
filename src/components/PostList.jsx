import { usePosts } from "../context/PostContext";
import PostCard from "./PostCard";

const PostList = () => {
  const { currentPosts } = usePosts();

  return (
    <div className="post-grid">
      {currentPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;
