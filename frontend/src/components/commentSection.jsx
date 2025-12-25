// // src/components/CommentSection.jsx
// import React, { useEffect, useState, useContext, useRef } from "react";
// import {
//   getCommentsByPost,
//   addComment,
//   getUnapprovedComments,
//   approveComment,
// } from "../api/commentApi";
// import { AuthContext } from "../context/AuthContext";
// import CommentItem from "./CommentItem";

// /* ----------------- Main CommentSection ----------------- */
// export default function CommentSection({ postId }) {
//   const { token, isAdmin } = useContext(AuthContext);
//   const [comments, setComments] = useState([]);
//   const [pending, setPending] = useState([]);
//   const [newText, setNewText] = useState("");
//   const [loading, setLoading] = useState(true);
//   const commentTextAreaRef = useRef(null); 

//   // This function is our robust check for a valid token
//   const hasValidToken = () => {
//     // Your console.log confirmed `token` is `null` (object), 
//     // so `token && ...` will correctly evaluate to falsy.
//     return token && token !== "null" && token !== "undefined";
//   };

//   // This handler triggers when the user clicks the text area
//   const handleCommentFocus = () => {
//     if (!hasValidToken()) {
//       alert("Please log in to leave a comment.");
//       // This removes focus from the text box after the alert
//       if (commentTextAreaRef.current) {
//         commentTextAreaRef.current.blur();
//       }
//     }
//   };

//   useEffect(() => {
//     let mounted = true;
//     const load = async () => {
//       setLoading(true);
//       try {
//         const res = await getCommentsByPost(postId);
//         if (!mounted) return;
//         setComments(res.data || []);

//         if (isAdmin && hasValidToken()) {
//           const p = await getUnapprovedComments(token);
//           setPending(p.data || []);
//         } else {
//           setPending([]);
//         }
//       } catch (err) {
//         console.error("Failed to load comments", err);
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     };
//     load();
//     return () => { mounted = false; };
//   }, [postId, token, isAdmin]);

//   const handleAddComment = async (e) => {
//     e.preventDefault();
//     if (!newText.trim()) return;
    
//     if (!hasValidToken()) {
//       alert("Please log in to comment.");
//       return;
//     }
//     try {
//       const res = await addComment(postId, { text: newText }, token);
//       const created = res.data.comment || res.data;
//       setComments((prev) => [created, ...(prev || [])]);
//       setNewText("");
//     } catch (err) {
//       console.error("Add comment error", err);
//       alert("Failed to add comment");
//     }
//   };

//   const handleReplyAdded = (parentId, replyObj) => {
//     setComments((prev) => {
//       if (!prev) return prev;
//       return prev.map((c) => {
//         if (c._id === parentId) {
//           const replies = c.replies ? [replyObj, ...c.replies] : [replyObj];
//           return { ...c, replies };
//         }
//         return c;
//       });
//     });
//   };

//   const handleVoteUpdated = (commentId, updatedComment) => {
//     const updateTree = (nodes) =>
//       nodes.map((n) => {
//         if (n._id === commentId) {
//           return { ...n, ...updatedComment };
//         }
//         if (n.replies && n.replies.length) {
//           return { ...n, replies: updateTree(n.replies) };
//         }
//         return n;
//       });

//     setComments((prev) => updateTree(prev || []));
//     setPending((prev) => prev?.map((p) => (p._id === commentId ? { ...p, ...updatedComment } : p)));
//   };

//   const handleApprove = async (id) => {
//     if (!hasValidToken()) return alert("No token");
//     try {
//       await approveComment(id, token);
//       const approved = pending.find((p) => p._id === id);
//       setPending((prev) => prev.filter((p) => p._id !== id));
//       if (approved) setComments((prev) => [approved, ...(prev || [])]);
//     } catch (err) {
//       console.error("Approve failed", err);
//       alert("Failed to approve");
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-4">
      
//       <h3 className="text-xl font-semibold mb-3">Leave a Comment</h3>
//       <form onSubmit={handleAddComment} className="mb-6">
//         <textarea
//           ref={commentTextAreaRef} 
//           rows={4}
//           value={newText}
//           onChange={(e) => setNewText(e.target.value)}
//           onFocus={handleCommentFocus} // Added onFocus event
//           placeholder="Write your comment..."
//           className="w-full p-3 border rounded"
//         />
//         <div className="mt-3">
//           {/* --- THIS IS THE FIX --- */}
//           <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
//         </div>
//       </form>

//       <h4 className="text-lg font-semibold mb-3">Comments</h4>

//       {loading ? (
//         <p>Loading comments...</p>
//       ) : comments.length === 0 ? (
//         <p className="text-gray-500">No comments yet.</p>
//       ) : (
//         <div className="space-y-4">
//           {comments.map((c) => (
//             <CommentItem key={c._id} item={c} token={token} isAdmin={isAdmin} onReplyAdded={handleReplyAdded} onVoteUpdated={handleVoteUpdated} />
//           ))}
//         </div>
//       )}

//       {/* admin pending */}
//       {isAdmin && hasValidToken() && pending.length > 0 && (
//         <div className="mt-8 border-t pt-4">
//           <h4 className="text-lg font-semibold text-orange-600 mb-3">Pending Comments</h4>
//           {pending.map((p) => (
//             <div key={p._id} className="flex items-start justify-between bg-yellow-50 border p-3 rounded mb-3">
//               <div>
//                 <p>{p.text}</p>
//                 <p className="text-sm text-gray-500">- {p.author?.username}</p>
//               </div>
//               <div className="flex gap-2">
//                 <button onClick={() => handleApprove(p._id)} className="px-3 py-1 bg-green-600 text-white rounded">Approve</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

//new -- 

import React, { useEffect, useState, useContext, useRef } from "react";
import {
  getCommentsByPost,
  addComment,
  getUnapprovedComments,
  approveComment,
} from "../api/commentApi";
import { AuthContext } from "../context/AuthContext";
import CommentItem from "./CommentItem";

export default function CommentSection({ postId }) {
  const { token, isAdmin } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [pending, setPending] = useState([]);
  const [newText, setNewText] = useState("");
  const [loading, setLoading] = useState(true);
  const commentTextAreaRef = useRef(null); 

  const hasValidToken = () => {
    return token && token !== "null" && token !== "undefined";
  };

  const handleCommentFocus = () => {
    if (!hasValidToken()) {
      alert("Please log in to leave a comment.");
      if (commentTextAreaRef.current) {
        commentTextAreaRef.current.blur();
      }
    }
  };

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const res = await getCommentsByPost(postId);
        if (!mounted) return;
        setComments(res.data || []);

        if (isAdmin && hasValidToken()) {
          const p = await getUnapprovedComments(token);
          setPending(p.data || []);
        } else {
          setPending([]);
        }
      } catch (err) {
        console.error("Failed to load comments", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, [postId, token, isAdmin]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newText.trim() || !hasValidToken()) return;
    
    try {
      const res = await addComment(postId, { text: newText }, token);
      const created = res.data.comment || res.data;
      setComments((prev) => [created, ...(prev || [])]);
      setNewText("");
    } catch (err) {
      alert("Failed to add comment");
    }
  };

  // ... (keeping handleReplyAdded and handleVoteUpdated logic same)
  const handleReplyAdded = (parentId, replyObj) => {
    setComments((prev) => {
      if (!prev) return prev;
      return prev.map((c) => {
        if (c._id === parentId) {
          const replies = c.replies ? [replyObj, ...c.replies] : [replyObj];
          return { ...c, replies };
        }
        return c;
      });
    });
  };

  const handleVoteUpdated = (commentId, updatedComment) => {
    const updateTree = (nodes) =>
      nodes.map((n) => {
        if (n._id === commentId) return { ...n, ...updatedComment };
        if (n.replies && n.replies.length) return { ...n, replies: updateTree(n.replies) };
        return n;
      });
    setComments((prev) => updateTree(prev || []));
    setPending((prev) => prev?.map((p) => (p._id === commentId ? { ...p, ...updatedComment } : p)));
  };

  const handleApprove = async (id) => {
    if (!hasValidToken()) return;
    try {
      await approveComment(id, token);
      const approved = pending.find((p) => p._id === id);
      setPending((prev) => prev.filter((p) => p._id !== id));
      if (approved) setComments((prev) => [approved, ...(prev || [])]);
    } catch (err) {
      alert("Failed to approve");
    }
  };

  return (
    <div className="mt-12 space-y-8">
      {/* --- Comment Input Card --- */}
      <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
        <h3 className="text-xl font-bold text-white mb-4">Leave a Comment</h3>
        <form onSubmit={handleAddComment}>
          <textarea
            ref={commentTextAreaRef} 
            rows={4}
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onFocus={handleCommentFocus}
            placeholder="Share your thoughts..."
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
          />
          <div className="mt-4 flex justify-end">
            <button 
              type="submit" 
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
            >
              Post Comment
            </button>
          </div>
        </form>
      </div>

      {/* --- Comments List --- */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <h4 className="text-lg font-bold text-white">Discussion</h4>
          <div className="h-px flex-1 bg-slate-800"></div>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-indigo-500"></div>
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-10 bg-slate-900/20 rounded-2xl border border-dashed border-slate-800">
            <p className="text-slate-500">No comments yet. Start the conversation!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {comments.map((c) => (
              <CommentItem 
                key={c._id} 
                item={c} 
                token={token} 
                isAdmin={isAdmin} 
                onReplyAdded={handleReplyAdded} 
                onVoteUpdated={handleVoteUpdated} 
              />
            ))}
          </div>
        )}
      </div>

      {/* --- Admin Pending Section --- */}
      {isAdmin && hasValidToken() && pending.length > 0 && (
        <div className="mt-12 p-6 bg-amber-900/10 border border-amber-500/20 rounded-2xl">
          <div className="flex items-center gap-2 mb-6 text-amber-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <h4 className="text-lg font-bold">Pending Review ({pending.length})</h4>
          </div>
          <div className="space-y-3">
            {pending.map((p) => (
              <div key={p._id} className="flex items-center justify-between bg-slate-900/50 border border-slate-700/50 p-4 rounded-xl">
                <div>
                  <p className="text-slate-200">{p.text}</p>
                  <p className="text-xs text-indigo-400 mt-1">Author: {p.author?.username}</p>
                </div>
                <button 
                  onClick={() => handleApprove(p._id)} 
                  className="px-4 py-2 bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-sm font-bold hover:bg-emerald-600 hover:text-white transition-all"
                >
                  Approve
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}