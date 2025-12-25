// // src/pages/ProfilePage.jsx
// import React, { useState, useEffect, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import { getMyPosts } from '../api/postApi'; // Fetches user's posts
// import { getMyComments } from '../api/commentApi'; // Fetches user's comments
// import { Link } from 'react-router-dom'; // To link to posts

// // Helper component to display status badges
// const StatusBadge = ({ status }) => {
//   let colorClass = '';
//   switch (status) {
//     case 'approved':
//       colorClass = 'bg-green-100 text-green-800';
//       break;
//     case 'rejected':
//       colorClass = 'bg-red-100 text-red-800';
//       break;
//     case 'pending':
//     default:
//       colorClass = 'bg-yellow-100 text-yellow-800';
//   }
//   return (
//     <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colorClass} capitalize`}>
//       {status}
//     </span>
//   );
// };

// export default function ProfilePage() {
//   const [posts, setPosts] = useState([]);
//   const [comments, setComments] = useState([]);
//   const [view, setView] = useState('posts'); // 'posts' or 'comments'
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null); // To show loading errors
//   const { token } = useContext(AuthContext);

//   useEffect(() => {
//     const loadData = async () => {
//       if (!token) {
//         setError("You must be logged in to view this page.");
//         setLoading(false);
//         return;
//       }
//       setLoading(true);
//       setError(null); // Clear previous errors
//       try {
//         // Fetch both posts and comments in parallel
//         const [postsRes, commentsRes] = await Promise.all([
//           getMyPosts(token),
//           getMyComments(token)
//         ]);
//         setPosts(postsRes.data);
//         setComments(commentsRes.data);
//       } catch (err) {
//         console.error("Failed to load user profile data:", err);
//         setError("Could not load your posts and comments. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadData();
//   }, [token]); // Re-run if the token changes (e.g., login/logout)

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-4">My Profile</h1>
//       <p className="text-lg text-gray-600 mb-6">View the status of your submissions.</p>

//       {/* Tabs */}
//       <div className="flex border-b mb-4">
//         <button
//           className={`py-2 px-4 ${view === 'posts' ? 'border-b-2 border-blue-500 font-semibold text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
//           onClick={() => setView('posts')}
//         >
//           My Posts ({posts.length})
//         </button>
//         <button
//           className={`py-2 px-4 ${view === 'comments' ? 'border-b-2 border-blue-500 font-semibold text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
//           onClick={() => setView('comments')}
//         >
//           My Comments ({comments.length})
//         </button>
//       </div>

//       {/* Loading and Error States */}
//       {loading && <p className="text-gray-500">Loading your content...</p>}
//       {error && <p className="text-red-500">{error}</p>}

//       {/* --- My Posts View --- */}
//       {view === 'posts' && !loading && !error && (
//         <div className="space-y-4">
//           {posts.length === 0 ? (
//             <p className="text-gray-500">You have not created any posts yet.</p>
//           ) : (
//             posts.map(post => (
//               <div key={post._id} className="p-4 border rounded-lg bg-white shadow-sm">
//                 <div className="flex justify-between items-start mb-2">
//                   {/* Link to post only if approved */}
//                   {post.status === 'approved' ? (
//                      <Link to={`/posts/${post._id}`} className="text-xl font-semibold text-blue-600 hover:underline break-words mr-4">
//                        {post.title}
//                      </Link>
//                    ) : (
//                      <span className="text-xl font-semibold text-gray-700 break-words mr-4">
//                        {post.title}
//                      </span>
//                    )}
//                   <StatusBadge status={post.status} />
//                 </div>
//                 {/* Display remarks only if rejected and remarks exist */}
//                 {post.status === 'rejected' && post.remarks && (
//                   <div className="mt-2 p-3 bg-red-50 border-l-4 border-red-400 rounded">
//                     <p className="font-semibold text-red-800 text-sm mb-1">Admin Remarks:</p>
//                     <p className="text-red-700 text-sm whitespace-pre-wrap">{post.remarks}</p>
//                   </div>
//                 )}
//               </div>
//             ))
//           )}
//         </div>
//       )}

//       {/* --- My Comments View --- */}
//       {view === 'comments' && !loading && !error && (
//         <div className="space-y-4">
//           {comments.length === 0 ? (
//             <p className="text-gray-500">You have not written any comments yet.</p>
//           ) : (
//             comments.map(comment => (
//               <div key={comment._id} className="p-4 border rounded-lg bg-white shadow-sm">
//                 <div className="flex justify-between items-start mb-2">
//                   <p className="text-gray-700 italic break-words mr-4">"{comment.text}"</p>
//                   <StatusBadge status={comment.status} />
//                 </div>
//                 <p className="text-sm text-gray-500 mb-1">
//                   On post:
//                   {/* Link to post only if the comment (and post) are approved */}
//                   {(comment.status === 'approved' && comment.postId) ? (
//                      <Link to={`/posts/${comment.postId._id}`} className="text-blue-600 hover:underline ml-1">
//                        {comment.postId.title || "View Post"}
//                      </Link>
//                    ) : (
//                      <span className="text-gray-600 ml-1">
//                        {comment.postId?.title || "Post not available"}
//                      </span>
//                    )}
//                 </p>
//                 {/* Display remarks only if rejected and remarks exist */}
//                 {comment.status === 'rejected' && comment.remarks && (
//                   <div className="mt-2 p-3 bg-red-50 border-l-4 border-red-400 rounded">
//                     <p className="font-semibold text-red-800 text-sm mb-1">Admin Remarks:</p>
//                     <p className="text-red-700 text-sm whitespace-pre-wrap">{comment.remarks}</p>
//                   </div>
//                 )}
//               </div>
//             ))
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

//new -- 
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getMyPosts } from '../api/postApi';
import { getMyComments } from '../api/commentApi';
import { Link } from 'react-router-dom';

// Modern Status Badge with Glow
const StatusBadge = ({ status }) => {
  let styles = '';
  switch (status) {
    case 'approved':
      styles = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      break;
    case 'rejected':
      styles = 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      break;
    case 'pending':
    default:
      styles = 'bg-amber-500/10 text-amber-400 border-amber-500/20';
  }
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold border ${styles}`}>
      {status}
    </span>
  );
};

export default function ProfilePage() {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [view, setView] = useState('posts'); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token, user } = useContext(AuthContext);

  useEffect(() => {
    const loadData = async () => {
      if (!token) {
        setError("You must be logged in to view this page.");
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const [postsRes, commentsRes] = await Promise.all([
          getMyPosts(token),
          getMyComments(token)
        ]);
        setPosts(postsRes.data);
        setComments(commentsRes.data);
      } catch (err) {
        console.error(err);
        setError("Could not load profile data.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [token]);

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      {/* Profile Header */}
      <div className="flex items-center gap-6 mb-10 p-8 bg-slate-900/40 border border-slate-800 rounded-3xl backdrop-blur-sm">
        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-3xl font-black text-white shadow-xl shadow-indigo-500/20">
          {user?.username?.charAt(0).toUpperCase() || "U"}
        </div>
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">{user?.username || "My Profile"}</h1>
          <p className="text-slate-400">Manage your contributions and track status</p>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex p-1 bg-slate-900/50 border border-slate-800 rounded-2xl mb-8 w-fit">
        <button
          className={`py-2.5 px-8 rounded-xl text-sm font-bold transition-all ${view === 'posts' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}
          onClick={() => setView('posts')}
        >
          Posts ({posts.length})
        </button>
        <button
          className={`py-2.5 px-8 rounded-xl text-sm font-bold transition-all ${view === 'comments' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}
          onClick={() => setView('comments')}
        >
          Comments ({comments.length})
        </button>
      </div>

      {loading && (
         <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500"></div>
         </div>
      )}
      
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-2xl text-center font-medium">
          {error}
        </div>
      )}

      {/* --- View Content --- */}
      {!loading && !error && (
        <div className="grid gap-4 animate-in fade-in slide-in-from-bottom-4">
          {view === 'posts' ? (
            posts.length === 0 ? (
              <p className="text-center py-20 text-slate-500 border border-dashed border-slate-800 rounded-3xl">No posts found.</p>
            ) : (
              posts.map(post => (
                <div key={post._id} className="p-6 bg-slate-800/30 border border-slate-700/50 rounded-2xl hover:border-slate-600 transition-colors">
                  <div className="flex justify-between items-center mb-4">
                    {post.status === 'approved' ? (
                       <Link to={`/posts/${post._id}`} className="text-lg font-bold text-white hover:text-indigo-400 transition-colors">
                         {post.title}
                       </Link>
                     ) : (
                       <span className="text-lg font-bold text-slate-400">{post.title}</span>
                     )}
                    <StatusBadge status={post.status} />
                  </div>
                  {post.status === 'rejected' && post.remarks && (
                    <div className="bg-rose-500/5 border-l-2 border-rose-500 p-4 rounded-r-xl">
                      <p className="text-xs font-black text-rose-500 uppercase tracking-widest mb-1">Reason for Rejection</p>
                      <p className="text-slate-300 text-sm">{post.remarks}</p>
                    </div>
                  )}
                </div>
              ))
            )
          ) : (
            comments.length === 0 ? (
              <p className="text-center py-20 text-slate-500 border border-dashed border-slate-800 rounded-3xl">No comments found.</p>
            ) : (
              comments.map(comment => (
                <div key={comment._id} className="p-6 bg-slate-800/30 border border-slate-700/50 rounded-2xl">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <p className="text-slate-200 italic font-medium">"{comment.text}"</p>
                    <StatusBadge status={comment.status} />
                  </div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">
                    On post: 
                    {(comment.status === 'approved' && comment.postId) ? (
                       <Link to={`/posts/${comment.postId._id}`} className="text-indigo-400 hover:text-indigo-300 ml-2 font-bold transition-colors">
                         {comment.postId.title}
                       </Link>
                     ) : (
                       <span className="ml-2">{comment.postId?.title || "N/A"}</span>
                     )}
                  </p>
                  {comment.status === 'rejected' && comment.remarks && (
                    <div className="mt-4 bg-rose-500/5 border-l-2 border-rose-500 p-4 rounded-r-xl">
                      <p className="text-xs font-black text-rose-500 uppercase tracking-widest mb-1">Reason for Rejection</p>
                      <p className="text-slate-300 text-sm">{comment.remarks}</p>
                    </div>
                  )}
                </div>
              ))
            )
          )}
        </div>
      )}
    </div>
  );
}