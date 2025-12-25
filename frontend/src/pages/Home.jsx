// // src/pages/Home.jsx
// import React, { useEffect, useState } from "react";
// import { getAllPosts } from "../api/postApi";
// import PostCard from "../components/PostCard";

// export default function Home() {
//   const [posts, setPosts] = useState([]);
//   // --- 1. Add state for the modal ---
//   const [selectedImage, setSelectedImage] = useState(null);

//   // ✅ Load all posts on mount
//   useEffect(() => {
//     const load = async () => {
//       try {
//         const res = await getAllPosts();
//         setPosts(res.data); // assuming backend returns an array of posts
//       } catch (err) {
//         console.error("Failed to load posts:", err);
//       }
//     };
//     load();
//   }, []);

//   // ✅ Update a post after like
//   const handleUpdatePost = (updatedPost) => {
//     setPosts((prev) =>
//       prev.map((p) => (p._id === updatedPost._id ? updatedPost : p))
//     );
//   };

//   // ✅ Remove post after deletion
//   const handleDeletePost = (deletedPostId) => {
//     setPosts((prev) => prev.filter((p) => p._id !== deletedPostId));
//   };

//   // --- 2. Add handlers for the modal ---
//   const handleImageClick = (imageUrl) => {
//     setSelectedImage(imageUrl);
//   };

//   const handleCloseModal = () => {
//     setSelectedImage(null);
//   };

//   return (
//     <div className="max-w-3xl mx-auto px-4 py-8">
//       <h2 className="text-2xl font-bold text-gray-800 mb-6">All Posts</h2>
//       {posts.length === 0 ? (
//         <p className="text-gray-500">No posts yet. Be the first to share!</p>
//       ) : (
//         <div className="space-y-4">
//           {posts.map((p) => (
//             <PostCard
//               key={p._id}
//               post={p}
//               onLike={handleUpdatePost}
//               onDelete={handleDeletePost}
//               onImageClick={handleImageClick} // --- 3. Pass the handler down ---
//             />
//           ))}
//         </div>
//       )}

//       {/* --- 4. Add the Modal component (copied from AdminDashboard) --- */}
//       {selectedImage && (
//         <div
//           // Modal Backdrop
//           className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
//           onClick={handleCloseModal} // Click background to close
//         >
//           <img
//             // Modal Image
//             src={selectedImage}
//             alt="Full-size post"
//             className="max-w-full max-h-full rounded-lg"
//             // Prevent clicking the image itself from closing
//             onClick={(e) => e.stopPropagation()} 
//           />
//           <button
//             // Close Button
//             className="absolute top-4 right-4 text-white text-3xl font-bold"
//             onClick={handleCloseModal}
//           >
//             &times;
//           </button>
//         </div>
//       )}
//       {/* --- End of Modal --- */}
//     </div>
//   );
// }


//new----   

import React, { useEffect, useState } from "react";
import { getAllPosts } from "../api/postApi";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAllPosts();
        setPosts(res.data);
      } catch (err) {
        console.error("Failed to load posts:", err);
      }
    };
    load();
  }, []);

  const handleUpdatePost = (updatedPost) => {
    setPosts((prev) =>
      prev.map((p) => (p._id === updatedPost._id ? updatedPost : p))
    );
  };

  const handleDeletePost = (deletedPostId) => {
    setPosts((prev) => prev.filter((p) => p._id !== deletedPostId));
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Feed
          </h2>
          <p className="text-slate-400 mt-1">Explore the latest discussions</p>
        </div>
        
        {/* Decorative element or secondary action can go here */}
        <div className=" rounded-full text-3xl font-extrabold text-white tracking-tight"> WELCOME </div>
      </div>

      {posts.length === 0 ? (
        <div className="bg-slate-800/50 border border-dashed border-slate-700 rounded-2xl p-20 text-center">
          <p className="text-slate-400 text-lg">No posts yet. Be the first to share!</p>
        </div>
      ) : (
        <div className="grid gap-6"> {/* Using a grid for better structure */}
          {posts.map((p) => (
            <div key={p._id} className="transition-transform duration-300 hover:-translate-y-1">
              <PostCard
                post={p}
                onLike={handleUpdatePost}
                onDelete={handleDeletePost}
                onImageClick={handleImageClick}
              />
            </div>
          ))}
        </div>
      )}

      {/* --- Modernized Modal --- */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center z-[100] p-4 transition-all"
          onClick={handleCloseModal}
        >
          <div className="relative group max-w-5xl w-full flex justify-center">
            <img
              src={selectedImage}
              alt="Full-size post"
              className="max-w-full max-h-[90vh] rounded-xl shadow-2xl border border-slate-700 object-contain"
              onClick={(e) => e.stopPropagation()} 
            />
            
            <button
              className="absolute -top-12 right-0 md:-right-12 text-slate-400 hover:text-white text-4xl font-light transition-colors"
              onClick={handleCloseModal}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}