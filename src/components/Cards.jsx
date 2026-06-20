import { usePosts } from "../context/PostContext";

function Card({ post }) {
  const { removePost } = usePosts();

  return (
    <div className="border rounded-xl p-2  bg-white ">
      <button
        onClick={() =>
          removePost(post.id)
        }
        className="  text-red-500 text-end "
      >
      <span className="text-red-800 bg-amber-200 px-2 rounded-full cursor-pointer ">X</span>
      </button>

      <h2 className="font-bold text-lg ">
        {post.title}
      </h2>

      <img
        src="/images.jpeg"
        alt=""
        className="w-full h-40 object-cover rounded-[2px_24px_2px_24px] my-4 mt-8"
      />

      <p className="text-gray-600">
        {post.body}
      </p>
    </div>
  );
}

export default Card;