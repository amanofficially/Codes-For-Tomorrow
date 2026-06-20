import { createContext, useContext, useEffect, useState } from "react";
import {
  CARDS_PER_PAGE,
  LOADING_DURATION_MS,
  POSTS_API_URL,
} from "../constants/config";

const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetch(POSTS_API_URL)
      .then((response) => response.json())
      .then((data) => {
        setPosts(data);
      })
      .catch((error) => {
        console.error("Error fetching posts:", error);
      });

    const timer = setTimeout(() => {
      setLoading(false);
    }, LOADING_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  const removePost = (postId) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));
  };

  const totalPages = Math.ceil(posts.length / CARDS_PER_PAGE) || 1;

  const goToPage = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const startIndex = (currentPage - 1) * CARDS_PER_PAGE;
  const currentPosts = posts.slice(startIndex, startIndex + CARDS_PER_PAGE);

  const value = {
    loading,
    currentPosts,
    currentPage,
    totalPages,
    goToPage,
    removePost,
  };

  return <PostContext.Provider value={value}>{children}</PostContext.Provider>;
};

export function usePosts() {
  return useContext(PostContext);
}
