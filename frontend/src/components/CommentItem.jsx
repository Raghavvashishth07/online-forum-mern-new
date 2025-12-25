// // src/components/CommentItem.jsx
// import React, { useState } from "react";
// import {
//   addReply,
//   upvoteComment,
//   downvoteComment,
//   getReplies,
// } from "../api/commentApi";

// /* --- small icons (inline SVGs) --- */
// const PaperPlane = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//     <line x1="22" y1="2" x2="11" y2="13"></line>
//     <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
//   </svg>
// );
// const UpIcon = () => <span style={{fontSize:14}}>👍</span>;
// const DownIcon = () => <span style={{fontSize:14}}>👎</span>;

// /* ---------------- Utility to normalize counts ---------------- */
// const countLength = (arr) => {
//   if (!arr) return 0;
//   if (Array.isArray(arr)) return arr.length;
//   if (typeof arr === "number") return arr;
//   return 0;
// };

// /* ----------------- Recursive comment item ----------------- */
// export default function CommentItem({ item, token, isAdmin, onReplyAdded, onVoteUpdated }) {
//   const [replies, setReplies] = useState(item.replies || []);
//   const [showReplies, setShowReplies] = useState(Boolean(item.replies && item.replies.length));
//   const [loadingReplies, setLoadingReplies] = useState(false);
//   const [showReplyBox, setShowReplyBox] = useState(false);
//   const [replyText, setReplyText] = useState("");
//   const [voting, setVoting] = useState(false);

//   // This function is a robust check for a valid token
//   const hasValidToken = () => {
//     return token && token !== "null" && token !== "undefined";
//   };

//   const handleLoadReplies = async () => {
//     if (showReplies) {
//       setShowReplies(false);
//       return;
//     }
//     if (replies && replies.length > 0) {
//       setShowReplies(true);
//       return;
//     }
//     try {
//       setLoadingReplies(true);
//       const res = await getReplies(item._id);
//       setReplies(res.data || []);
//       setShowReplies(true);
//     } catch (err) {
//       console.error("Failed to load replies", err);
//     } finally {
//       setLoadingReplies(false);
//     }
//   };

//   const handleVote = async (type) => {
//     // --- THIS IS THE FIX ---
//     if (!hasValidToken()) { // Use robust check
//       alert("Please log in to vote.");
//       return;
//     }
//     // --- END OF FIX ---
//     if (voting) return;
//     try {
//       setVoting(true);
//       const res = type === "up" ? await upvoteComment(item._id, token) : await downvoteComment(item._id, token);
//       const updated = res.data.comment || res.data;
//       onVoteUpdated && onVoteUpdated(item._id, updated);
//     } catch (err) {
//       console.error("Vote error:", err);
//     } finally {
//       setVoting(false);
//     }
//   };

//   const handleReplySubmit = async (e) => {
//     e.preventDefault();
//     if (!replyText.trim()) return;
    
//     if (!hasValidToken()) { // Use robust check
//       alert("Please log in to reply.");
//       return;
//     }
//     try {
//       const res = await addReply(item._id, { text: replyText }, token);
//       const newReply = res.data.reply || res.data;
//       setReplies((prev) => [newReply, ...(prev || [])]);
//       setShowReplies(true);
//       setShowReplyBox(false);
//       setReplyText("");
//       onReplyAdded && onReplyAdded(item._id, newReply);
//     } catch (err)
//  {
//       console.error("Reply error:", err);
//       alert("Failed to post reply.");
//     }
//   };

//   const handleReplyClick = () => {
//     // --- THIS IS THE DEBUG LINE ---
//     // If this fix doesn't work, please tell me what this line prints in your console.
//     console.log("DEBUG: Token value is:", token, "| Type is:", typeof token);
    
//     // --- THIS IS THE FIX ---
//     if (!hasValidToken()) { // Use robust check
//       alert("Please log in to reply.");
//       return;
//     }
//     // --- END OF FIX ---
//     setShowReplyBox((s) => !s);
//   };

//   return (
//     <div className="mb-4">
//       <div className="p-3 bg-gray-50 border rounded">
//         <div className="flex justify-between">
//           <div>
//             <p className="text-gray-800">{item.text}</p>
//             <p className="text-sm text-gray-500 mt-1">- {item.author?.username || "User"}</p>
//           </div>
//         </div>

//         <div className="flex gap-4 items-center mt-3 text-sm">
//           <button onClick={() => handleVote("up")} disabled={voting} className="flex items-center gap-1 hover:text-green-600">
//             <UpIcon /> <span>{countLength(item.upvotes)}</span>
//           </button>

//           <button onClick={() => handleVote("down")} disabled={voting} className="flex items-center gap-1 hover:text-red-600">
//             <DownIcon /> <span>{countLength(item.downvotes)}</span>
//           </button>

//           <button onClick={handleReplyClick} className="text-blue-600 hover:underline">
//             Reply
//           </button>

//           <button onClick={handleLoadReplies} className="text-gray-600 hover:underline">
//             {loadingReplies ? "Loading..." : showReplies ? `Hide Replies (${replies?.length || 0})` : `View Replies (${replies?.length || 0})`}
//           </button>
//         </div>

//         {showReplyBox && (
//           <form onSubmit={handleReplySubmit} className="mt-3">
//             <textarea
//               value={replyText}
//               onChange={(e) => setReplyText(e.target.value)}
//               rows={2}
//               className="w-full border rounded p-2"
//               placeholder="Write a reply..."
//             />
//             <div className="mt-2">
//               <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-2">
//                 <PaperPlane /> <span>Reply</span>
//               </button>
//             </div>
//           </form>
//         )}
//       </div>

//       {/* Nested replies (recursive) */}
//       {showReplies && replies && replies.length > 0 && (
//         <div className="ml-6 mt-3 space-y-3">
//           {replies.map((r) => (
//             <CommentItem key={r._id} item={r} token={token} isAdmin={isAdmin} onReplyAdded={onReplyAdded} onVoteUpdated={onVoteUpdated} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

//new -- 

import React, { useState } from "react";
import {
  addReply,
  upvoteComment,
  downvoteComment,
  getReplies,
} from "../api/commentApi";

/* --- Modern Icons --- */
const PaperPlane = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const UpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10l5-5 5 5M7 14l5 5 5-5"/></svg>
);

/* ---------------- Utility ---------------- */
const countLength = (arr) => {
  if (!arr) return 0;
  if (Array.isArray(arr)) return arr.length;
  if (typeof arr === "number") return arr;
  return 0;
};

export default function CommentItem({ item, token, isAdmin, onReplyAdded, onVoteUpdated }) {
  const [replies, setReplies] = useState(item.replies || []);
  const [showReplies, setShowReplies] = useState(Boolean(item.replies && item.replies.length));
  const [loadingReplies, setLoadingReplies] = useState(false);
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [voting, setVoting] = useState(false);

  const hasValidToken = () => token && token !== "null" && token !== "undefined";

  const handleLoadReplies = async () => {
    if (showReplies) { setShowReplies(false); return; }
    if (replies && replies.length > 0) { setShowReplies(true); return; }
    try {
      setLoadingReplies(true);
      const res = await getReplies(item._id);
      setReplies(res.data || []);
      setShowReplies(true);
    } catch (err) { console.error(err);
    } finally { setLoadingReplies(false); }
  };

  const handleVote = async (type) => {
    if (!hasValidToken()) return alert("Please log in to vote.");
    if (voting) return;
    try {
      setVoting(true);
      const res = type === "up" ? await upvoteComment(item._id, token) : await downvoteComment(item._id, token);
      const updated = res.data.comment || res.data;
      onVoteUpdated && onVoteUpdated(item._id, updated);
    } catch (err) { console.error(err);
    } finally { setVoting(false); }
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !hasValidToken()) return alert("Please log in to reply.");
    try {
      const res = await addReply(item._id, { text: replyText }, token);
      const newReply = res.data.reply || res.data;
      setReplies((prev) => [newReply, ...(prev || [])]);
      setShowReplies(true);
      setShowReplyBox(false);
      setReplyText("");
      onReplyAdded && onReplyAdded(item._id, newReply);
    } catch (err) { alert("Failed to post reply."); }
  };

  return (
    <div className="relative">
      {/* Main Comment Body */}
      <div className="group relative bg-slate-800/20 border border-slate-700/40 rounded-2xl p-4 transition-all hover:bg-slate-800/40">
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white uppercase">
              {item.author?.username?.charAt(0) || "U"}
            </div>
            <span className="font-bold text-slate-200 text-sm">
              {item.author?.username || "User"}
            </span>
          </div>
        </div>

        <p className="text-slate-300 text-sm leading-relaxed mb-4 ml-10">
          {item.text}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-6 items-center ml-10 text-xs font-semibold">
          <div className="flex items-center bg-slate-900/50 rounded-lg p-1 border border-slate-700/50">
            <button 
              onClick={() => handleVote("up")} 
              disabled={voting}
              className="px-2 py-1 hover:text-indigo-400 transition-colors flex items-center gap-1"
            >
              <UpIcon /> <span className="text-slate-400">{countLength(item.upvotes)}</span>
            </button>
            <div className="w-[1px] h-3 bg-slate-700 mx-1"></div>
            <button 
              onClick={() => handleVote("down")} 
              disabled={voting}
              className="px-2 py-1 hover:text-rose-400 transition-colors rotate-180"
            >
              <UpIcon />
            </button>
          </div>

          <button 
            onClick={() => {
              if(!hasValidToken()) return alert("Please log in to reply.");
              setShowReplyBox(!showReplyBox);
            }} 
            className="text-slate-400 hover:text-white transition-colors"
          >
            Reply
          </button>

          <button 
            onClick={handleLoadReplies} 
            className="text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            {loadingReplies ? "..." : showReplies ? `Hide (${replies?.length})` : `Replies (${replies?.length})`}
          </button>
        </div>

        {/* Reply Input Area */}
        {showReplyBox && (
          <form onSubmit={handleReplySubmit} className="mt-4 ml-10 animate-in fade-in slide-in-from-top-2">
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows={2}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="Write a polite reply..."
            />
            <div className="mt-2 flex justify-end">
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all">
                <PaperPlane /> Post Reply
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Nested Replies with Thread Line */}
      {showReplies && replies && replies.length > 0 && (
        <div className="ml-10 mt-2 pl-4 border-l-2 border-slate-800 space-y-4">
          {replies.map((r) => (
            <CommentItem 
              key={r._id} 
              item={r} 
              token={token} 
              isAdmin={isAdmin} 
              onReplyAdded={onReplyAdded} 
              onVoteUpdated={onVoteUpdated} 
            />
          ))}
        </div>
      )}
    </div>
  );
}