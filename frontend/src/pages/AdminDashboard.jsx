// // src/pages/AdminDashboard.jsx
// import React, { useState, useEffect, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import { getUnapprovedPosts, approvePost, rejectPost } from '../api/postApi';
// import { getUnapprovedComments, approveComment, rejectComment } from '../api/commentApi';
// import { PendingPostContext } from '../context/PendingPostContext';

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function AdminDashboard() {
//   const [posts, setPosts] = useState([]);
//   const [comments, setComments] = useState([]);
//   const [view, setView] = useState('posts');
//   const [rejectingItem, setRejectingItem] = useState(null); // { id: '...', type: 'post'/'comment' }
//   const [remarks, setRemarks] = useState("");
//   const [error, setError] = useState("");
//   const { token } = useContext(AuthContext);
//   const { fetchPendingCount } = useContext(PendingPostContext);
//   const [selectedImage, setSelectedImage] = useState(null);

//   const loadUnapprovedComments = async () => {
//     if (!token) return;
//     try {
//       const res = await getUnapprovedComments(token);
//       setComments(res.data);
//     } catch (err) {
//       console.error("Failed to load unapproved comments:", err.response?.data || err);
//     }
//   };

//   const loadUnapprovedPosts = async () => {
//     if (!token) return;
//     try {
//       const res = await getUnapprovedPosts(token);
//       setPosts(res.data);
//     } catch (err) {
//       console.error("Failed to load unapproved posts:", err.response?.data || err);
//     }
//   };
  
//   useEffect(() => {
//     loadUnapprovedPosts();
//     loadUnapprovedComments();
//   }, [token]);

//   const handleApprovePost = async (id) => {
//     try {
//       await approvePost(id, token);
//       setPosts((prev) => prev.filter((p) => p._id !== id));
//       fetchPendingCount();
//       alert("Post approved successfully!");
//     } catch (err) {
//       console.error("Approval failed:", err.response?.data || err);
//     }
//   };

//   const handleApproveComment = async (id) => {
//     try {
//       await approveComment(id, token);
//       setComments((prev) => prev.filter((c) => c._id !== id));
//       fetchPendingCount();
//       alert("Comment approved successfully!");
//     } catch (err) {
//       console.error("Comment approval failed:", err.response?.data || err);
//     }
//   };

//   const startReject = (id, type) => {
//     setRejectingItem({ id, type });
//     setError(""); // Clear old errors
//   };

//   const cancelReject = () => {
//     setRejectingItem(null);
//     setRemarks("");
//     setError("");
//   };

//   const handleConfirmReject = async () => {
//     if (!remarks) {
//       return setError("Remarks are required to reject.");
//     }
//     setError("");
    
//     try {
//       if (rejectingItem.type === 'post') {
//         await rejectPost(rejectingItem.id, remarks, token);
//         setPosts((prev) => prev.filter((p) => p._id !== rejectingItem.id));
//         alert("Post rejected successfully!");
//       } else if (rejectingItem.type === 'comment') {
//         await rejectComment(rejectingItem.id, remarks, token);
//         setComments((prev) => prev.filter((c) => c._id !== rejectingItem.id));
//         alert("Comment rejected successfully!");
//       }
//       fetchPendingCount();
//       cancelReject(); // Reset the UI
//     } catch (err) {
//       console.error("Rejection failed:", err.response?.data || err);
//       setError("Rejection failed. Please try again.");
//     }
//   };

//   const handleCloseModal = () => {
//     setSelectedImage(null);
//   };

//   // Helper to build image URL (handles both old and new links)
//   const getFullImageUrl = (imageUrl) => {
//     if (!imageUrl) return null;
//     if (imageUrl.startsWith('http')) return imageUrl;
//     return `${API_URL}${imageUrl}`;
//   };

//   const renderRejectBox = (item) => {
//     if (!rejectingItem || rejectingItem.id !== item._id) return null;
    
//     return (
//       <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded">
//         <label htmlFor={`remarks-${item._id}`} className="block text-sm font-medium text-gray-700">
//           Reason for Rejection (Remarks)
//         </label>
//         <textarea
//           id={`remarks-${item._id}`}
//           value={remarks}
//           onChange={(e) => setRemarks(e.target.value)}
//           rows={3}
//           className="w-full p-2 border border-gray-300 rounded-md mt-1"
//           placeholder="e.g., Inappropriate content, spam, etc."
//         />
//         {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//         <div className="flex gap-2 mt-2">
//           <button
//             onClick={handleConfirmReject}
//             className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
//           >
//             Confirm Reject
//           </button>
//           <button
//             onClick={cancelReject}
//             className="bg-gray-300 text-gray-800 px-3 py-1 rounded hover:bg-gray-400"
//           >
//             Cancel
//           </button>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

//       <div className="flex border-b mb-4">
//         <button
//           className={`py-2 px-4 ${view === 'posts' ? 'border-b-2 border-blue-500 font-semibold' : 'text-gray-500'}`}
//           onClick={() => setView('posts')}
//         >
//           Pending Posts ({posts.length})
//         </button>
//         <button
//           className={`py-2 px-4 ${view === 'comments' ? 'border-b-2 border-blue-500 font-semibold' : 'text-gray-500'}`}
//           onClick={() => setView('comments')}
//         >
//           Pending Comments ({comments.length})
//         </button>
//       </div>

//       {/* Posts View */}
//       {view === 'posts' && (
//         <div>
//           {posts.length === 0 ? (
//             <p className="text-gray-500">No unapproved posts found.</p>
//           ) : (
//             <div className="space-y-4">
//               {posts.map((post) => {
//                 const fullImageUrl = getFullImageUrl(post.imageUrl);
//                 return (
//                   <div key={post._id} className="p-4 border rounded shadow-sm bg-white">
//                     <h3 className="font-bold text-lg">{post.title}</h3>
//                     {fullImageUrl && (
//                       <img
//                         src={fullImageUrl}
//                         alt={post.title}
//                         className="my-3 w-full max-h-80 rounded-lg object-cover cursor-pointer"
//                         onClick={() => setSelectedImage(fullImageUrl)}
//                       />
//                     )}
//                     <p className="text-gray-600 mb-2">{post.content}</p>
//                     <p className="text-sm text-gray-500">
//                       Author: {post.author?.username || "Unknown"}
//                     </p>
                    
//                     <div className="mt-3 flex gap-2">
//                       <button
//                         onClick={() => handleApprovePost(post._id)}
//                         className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
//                       >
//                         Approve
//                       </button>
//                       <button
//                         onClick={() => startReject(post._id, 'post')}
//                         className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
//                       >
//                         Reject
//                       </button>
//                     </div>

//                     {renderRejectBox(post)}
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       )}

//       {/* Comments View */}
//       {view === 'comments' && (
//         <div>
//           {comments.length === 0 ? (
//             <p className="text-gray-500">No unapproved comments found.</p>
//           ) : (
//             <div className="space-y-4">
//               {comments.map((comment) => (
//                 <div key={comment._id} className="p-4 border rounded shadow-sm bg-white">
//                   <p className="text-gray-800">{comment.text}</p>
//                   <p className="text-sm text-gray-500 mt-2">
//                     Author: {comment.author?.username || "Unknown"}
//                   </p>
                  
//                   {/* --- THIS IS THE FIX --- */}
//                   <p className="text-sm text-gray-400">
//                     On Post: {comment.postId?.title || "N/A"}
//                   </p>
//                   {/* --- END OF FIX --- */}
                  
//                   <div className="mt-3 flex gap-2">
//                     <button
//                       onClick={() => handleApproveComment(comment._id)}
//                       className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
//                     >
//                       Approve
//                     </button>
//                     <button
//                       onClick={() => startReject(comment._id, 'comment')}
//                       className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
//                     >
//                       Reject
//                     </button>
//                   </div>

//                   {renderRejectBox(comment)}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       )}

//       {/* Image Modal */}
//       {selectedImage && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
//           onClick={handleCloseModal}
//         >
//           <img
//             src={selectedImage}
//             alt="Full-size post"
//             className="max-w-full max-h-full rounded-lg"
//             onClick={(e) => e.stopPropagation()} 
//           />
//           <button
//             className="absolute top-4 right-4 text-white text-3xl font-bold"
//             onClick={handleCloseModal}
//           >
//             &times;
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

//new --- 

import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getUnapprovedPosts, approvePost, rejectPost } from '../api/postApi';
import { getUnapprovedComments, approveComment, rejectComment } from '../api/commentApi';
import { PendingPostContext } from '../context/PendingPostContext';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AdminDashboard() {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [view, setView] = useState('posts');
  const [rejectingItem, setRejectingItem] = useState(null); 
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");
  const { token } = useContext(AuthContext);
  const { fetchPendingCount } = useContext(PendingPostContext);
  const [selectedImage, setSelectedImage] = useState(null);

  const loadUnapprovedComments = async () => {
    if (!token) return;
    try {
      const res = await getUnapprovedComments(token);
      setComments(res.data);
    } catch (err) { console.error(err); }
  };

  const loadUnapprovedPosts = async () => {
    if (!token) return;
    try {
      const res = await getUnapprovedPosts(token);
      setPosts(res.data);
    } catch (err) { console.error(err); }
  };
  
  useEffect(() => {
    loadUnapprovedPosts();
    loadUnapprovedComments();
  }, [token]);

  const handleApprovePost = async (id) => {
    try {
      await approvePost(id, token);
      setPosts((prev) => prev.filter((p) => p._id !== id));
      fetchPendingCount();
    } catch (err) { console.error(err); }
  };

  const handleApproveComment = async (id) => {
    try {
      await approveComment(id, token);
      setComments((prev) => prev.filter((c) => c._id !== id));
      fetchPendingCount();
    } catch (err) { console.error(err); }
  };

  const handleConfirmReject = async () => {
    if (!remarks) return setError("Remarks are required to reject.");
    try {
      if (rejectingItem.type === 'post') {
        await rejectPost(rejectingItem.id, remarks, token);
        setPosts((prev) => prev.filter((p) => p._id !== rejectingItem.id));
      } else {
        await rejectComment(rejectingItem.id, remarks, token);
        setComments((prev) => prev.filter((c) => c._id !== rejectingItem.id));
      }
      fetchPendingCount();
      setRejectingItem(null);
      setRemarks("");
    } catch (err) { setError("Rejection failed."); }
  };

  const getFullImageUrl = (imageUrl) => {
    if (!imageUrl) return null;
    return imageUrl.startsWith('http') ? imageUrl : `${API_URL}${imageUrl}`;
  };

  const renderRejectBox = (item) => {
    if (!rejectingItem || rejectingItem.id !== item._id) return null;
    return (
      <div className="mt-4 p-4 bg-slate-900/50 border border-rose-500/30 rounded-xl animate-in fade-in slide-in-from-top-2">
        <label className="block text-sm font-semibold text-rose-400 mb-2">
          Reason for Rejection
        </label>
        <textarea
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          rows={3}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-rose-500 outline-none transition-all"
          placeholder="Explain why this was rejected..."
        />
        {error && <p className="text-rose-500 text-xs mt-2">{error}</p>}
        <div className="flex gap-3 mt-4">
          <button onClick={handleConfirmReject} className="bg-rose-600 hover:bg-rose-500 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
            Confirm Reject
          </button>
          <button onClick={() => setRejectingItem(null)} className="bg-slate-700 hover:bg-slate-600 text-slate-200 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
            Cancel
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-white tracking-tight">Admin Dashboard</h1>
        <p className="text-slate-400 mt-2">Moderate pending community content</p>
      </header>

      {/* Modern Tabs */}
      <div className="flex p-1 bg-slate-900/50 border border-slate-800 rounded-2xl mb-8 w-fit">
        <button
          className={`py-2 px-6 rounded-xl text-sm font-bold transition-all ${view === 'posts' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}
          onClick={() => setView('posts')}
        >
          Pending Posts ({posts.length})
        </button>
        <button
          className={`py-2 px-6 rounded-xl text-sm font-bold transition-all ${view === 'comments' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}
          onClick={() => setView('comments')}
        >
          Pending Comments ({comments.length})
        </button>
      </div>

      <div className="grid gap-6">
        {view === 'posts' ? (
          posts.length === 0 ? (
            <div className="text-center py-20 bg-slate-900/20 border border-dashed border-slate-800 rounded-3xl text-slate-500">All caught up! No pending posts.</div>
          ) : (
            posts.map((post) => (
              <div key={post._id} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex flex-col md:flex-row gap-6">
                  {post.imageUrl && (
                    <img
                      src={getFullImageUrl(post.imageUrl)}
                      alt=""
                      className="w-full md:w-48 h-32 object-cover rounded-xl border border-slate-700 cursor-zoom-in"
                      onClick={() => setSelectedImage(getFullImageUrl(post.imageUrl))}
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{post.title}</h3>
                    <p className="text-slate-400 text-sm line-clamp-3 mb-4">{post.content}</p>
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-indigo-400">
                      <span>By {post.author?.username || "Unknown"}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-3 border-t border-slate-700/50 pt-5">
                  <button onClick={() => handleApprovePost(post._id)} className="bg-emerald-600/10 hover:bg-emerald-600 text-emerald-500 hover:text-white border border-emerald-600/20 px-6 py-2 rounded-xl text-sm font-bold transition-all">
                    Approve
                  </button>
                  <button onClick={() => setRejectingItem({id: post._id, type: 'post'})} className="bg-rose-600/10 hover:bg-rose-600 text-rose-500 hover:text-white border border-rose-600/20 px-6 py-2 rounded-xl text-sm font-bold transition-all">
                    Reject
                  </button>
                </div>
                {renderRejectBox(post)}
              </div>
            ))
          )
        ) : (
          comments.length === 0 ? (
            <div className="text-center py-20 bg-slate-900/20 border border-dashed border-slate-800 rounded-3xl text-slate-500">No pending comments found.</div>
          ) : (
            comments.map((comment) => (
              <div key={comment._id} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6">
                <p className="text-white italic">"{comment.text}"</p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-400">By <span className="text-indigo-400">{comment.author?.username}</span></span>
                  <span className="text-slate-500 font-mono">Post: {comment.postId?.title || "N/A"}</span>
                </div>
                <div className="mt-5 flex gap-3">
                  <button onClick={() => handleApproveComment(comment._id)} className="text-emerald-500 hover:bg-emerald-500/10 px-4 py-1.5 rounded-lg border border-emerald-500/20 text-sm font-bold transition-all">
                    Approve
                  </button>
                  <button onClick={() => setRejectingItem({id: comment._id, type: 'comment'})} className="text-rose-500 hover:bg-rose-500/10 px-4 py-1.5 rounded-lg border border-rose-500/20 text-sm font-bold transition-all">
                    Reject
                  </button>
                </div>
                {renderRejectBox(comment)}
              </div>
            ))
          )
        )}
      </div>

      {/* Cinematic Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center z-[100] p-4" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="" className="max-w-full max-h-full rounded-2xl shadow-2xl border border-slate-800" />
          <button className="absolute top-6 right-6 text-white text-4xl font-light hover:text-indigo-400">&times;</button>
        </div>
      )}
    </div>
  );
}