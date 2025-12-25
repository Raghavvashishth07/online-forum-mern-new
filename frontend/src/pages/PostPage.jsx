// // src/pages/PostPage.jsx
// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import { getPost } from '../api/postApi';
// import CommentSection from '../components/CommentSection';

// // This is the URL for your backend
// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function PostPage() {
//   const [post, setPost] = useState(null);
//   const [isPostLoading, setIsPostLoading] = useState(true);
//   const [postError, setPostError] = useState(null);
  
//   const { id: postId } = useParams();

//   useEffect(() => {
//     // Function to load the post itself
//     const loadPost = async () => {
//       try {
//         setIsPostLoading(true);
//         setPostError(null);
//         const postRes = await getPost(postId);
//         setPost(postRes.data);
//       } catch (err) {
//         console.error("Failed to load post:", err);
//         setPostError(err.response?.data?.msg || err.message || "Failed to fetch post.");
//       } finally {
//         setIsPostLoading(false);
//       }
//     };

//     if (postId) {
//       loadPost();
//     }
//   }, [postId]);

//   // --- Render Logic ---
//   if (isPostLoading) {
//     return <p className="p-4">Loading post...</p>;
//   }

//   if (postError) {
//     return <p className="p-4 text-red-500">Error: {postError}</p>;
//   }

//   if (!post) {
//     return <p className="p-4">Post not found.</p>;
//   }
  
//   // This logic checks if the URL is a full Cloudinary link or an old local path
//   let fullImageUrl = null;
//   if (post.imageUrl) {
//     if (post.imageUrl.startsWith('http')) {
//       // It's a new Cloudinary link
//       fullImageUrl = post.imageUrl;
//     } else {
//       // It's an old local link
//       fullImageUrl = `${API_URL}${post.imageUrl}`;
//     }
//   }

//   return (
//     <div className="max-w-2xl mx-auto p-4">
//       {/* Post Details */}
//       <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
//       <p className="text-sm text-gray-500 mb-4">
//         By {post.author?.username || "Unknown"}
//       </p>
      
//       {fullImageUrl && (
//         <img src={fullImageUrl} alt={post.title} className="w-full rounded-lg mb-4" />
//       )}
//       <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>

//       <hr className="my-6" />
      
//       <CommentSection postId={postId} />
      
//     </div>
//   );
// }

//new --- 

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPost } from '../api/postApi';
import CommentSection from '../components/CommentSection';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function PostPage() {
  const [post, setPost] = useState(null);
  const [isPostLoading, setIsPostLoading] = useState(true);
  const [postError, setPostError] = useState(null);
  
  const { id: postId } = useParams();

  useEffect(() => {
    const loadPost = async () => {
      try {
        setIsPostLoading(true);
        setPostError(null);
        const postRes = await getPost(postId);
        setPost(postRes.data);
      } catch (err) {
        console.error("Failed to load post:", err);
        setPostError(err.response?.data?.msg || err.message || "Failed to fetch post.");
      } finally {
        setIsPostLoading(false);
      }
    };

    if (postId) loadPost();
  }, [postId]);

  if (isPostLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        <p className="text-slate-400 animate-pulse">Loading discussion...</p>
      </div>
    );
  }

  if (postError) {
    return (
      <div className="max-w-2xl mx-auto mt-20 p-8 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-center">
        <p className="text-rose-400 font-semibold">Error: {postError}</p>
        <Link to="/" className="inline-block mt-4 text-indigo-400 hover:underline">Back to Home</Link>
      </div>
    );
  }

  if (!post) return <p className="p-4 text-center text-slate-500">Post not found.</p>;
  
  let fullImageUrl = null;
  if (post.imageUrl) {
    fullImageUrl = post.imageUrl.startsWith('http') ? post.imageUrl : `${API_URL}${post.imageUrl}`;
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      {/* Back Button */}
      <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors group">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Feed
      </Link>

      <article className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-sm">
        {/* Post Hero Image */}
        {fullImageUrl && (
          <div className="w-full h-[400px] relative">
            <img 
              src={fullImageUrl} 
              alt={post.title} 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
          </div>
        )}

        <div className="p-8 md:p-12">
          {/* Post Meta */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white uppercase shadow-lg shadow-indigo-500/20">
              {post.author?.username?.charAt(0) || "?"}
            </div>
            <div>
              <p className="text-white font-bold leading-none">
                {post.author?.username || "Unknown Author"}
              </p>
              <p className="text-slate-500 text-xs mt-1 uppercase tracking-widest font-semibold">Author</p>
            </div>
          </div>

          {/* Post Content */}
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight tracking-tight">
            {post.title}
          </h1>
          
          <div className="prose prose-invert max-w-none">
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>
          </div>
        </div>
      </article>

      {/* Separator */}
      <div className="my-12 flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-800"></div>
        <span className="text-slate-500 uppercase tracking-widest text-xs font-bold">End of Post</span>
        <div className="h-px flex-1 bg-slate-800"></div>
      </div>

      {/* Comments Section Container */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <CommentSection postId={postId} />
      </div>
    </div>
  );
}