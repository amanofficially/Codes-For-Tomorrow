import { PostProvider, usePosts } from "./context/PostContext";
import Loading from "./components/Loading";
import PostList from "./components/PostList";
import Pagination from "./components/Pagination";

const AppContent = () => {
  const { loading, currentPosts } = usePosts();

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="app-container">
      <h1 className="app-heading">Post List</h1>

      {currentPosts.length === 0 ? (
        <p className="empty-message">No posts left to show.</p>
      ) : (
        <>
          <PostList />
          <Pagination />
        </>
      )}
    </div>
  );
};

const App = () => {
  return (
    <PostProvider>
      <AppContent />
    </PostProvider>
  );
};

export default App;
