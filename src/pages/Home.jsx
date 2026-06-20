import { useState } from "react";
import Card from "../components/Cards";
import Pagination from "../components/Pagination";
import { usePosts } from "../context/PostContext";

function Home() {
  const { posts, loading } =
    usePosts();

  const [currentPage, setCurrentPage] =
    useState(1);

  const postsPerPage = 6;

  const lastIndex =
    currentPage * postsPerPage;

  const firstIndex =
    lastIndex - postsPerPage;

  const currentPosts = posts.slice(
    firstIndex,
    lastIndex
  );

  const totalPages = Math.ceil(
    posts.length / postsPerPage
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto md:p-8 px-24">
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-2 md:gap-18 gap-2  2">
        {currentPosts.map((post) => (
          <Card
            key={post.id}
            post={post}
          />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        setCurrentPage={
          setCurrentPage
        }
        totalPages={totalPages}
      />
    </div>
  );
}

export default Home;