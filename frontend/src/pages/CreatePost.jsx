// // src/pages/CreatePost.jsx
// import React, { useState, useContext } from "react";
// import { createPost, uploadImage } from "../api/postApi";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";
// import { PendingPostContext } from "../context/PendingPostContext";

// export default function CreatePost() {
//   const [title, setTitle] = useState("");  
//   const [content, setContent] = useState(""); 
//   const [file, setFile] = useState(null);
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const nav = useNavigate();
  
//   const { token, isAdmin } = useContext(AuthContext); 
//   const { fetchPendingCount } = useContext(PendingPostContext);

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const submit = async (e) => {
//     e.preventDefault();
//     if (!token) return alert("Please log in to create a post.");
    
//     setLoading(true); 
    
//     try {
//       let imageUrl = null;

//       // 1. UPLOAD IMAGE FIRST (if one exists)
//       if (file) {
//         const uploadRes = await uploadImage(file, token);
//         imageUrl = uploadRes.data.imageUrl; // Get the URL from Cloudinary
//       }

//       // 2. CREATE POST with JSON data
//       const postData = {
//         title,
//         content,
//         imageUrl: imageUrl, // Send the Cloudinary URL
//       };

//       const res = await createPost(postData, token); // Send JSON
      
//       fetchPendingCount(); 

//       if (!isAdmin && res.data.msg) {
//         setMessage(res.data.msg + ". Redirecting home...");
//         setTimeout(() => {
//           nav("/");
//         }, 3000); 
//       } else {
//         nav("/");
//       }

//     } catch (err) {
//       console.error(err);
//       alert("Failed to create post. Check console and server logs.");
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
//       <form onSubmit={submit} className="space-y-4">
//         <h2 className="text-2xl font-semibold mb-4 text-gray-800">Create Post</h2>

//         {message && (
//           <div className="p-3 bg-blue-100 text-blue-800 rounded-lg">
//             {message}
//           </div>
//         )}
        
//         <label htmlFor="title">Title</label>
//         <input
//           id="title"
//           placeholder="Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
//           required
//         />

//         <label htmlFor="content">Body</label>
//         <textarea
//           id="content"
//           placeholder="Body" 
//           value={content} 
//           onChange={(e) => setContent(e.target.value)} 
//           className="w-full border border-gray-300 rounded-md p-2 h-40 focus:ring-2 focus:ring-blue-500 outline-none"
//           required
//         />
        
//         <label htmlFor="image">Image (jpg, png, jpeg)</label>
//         <input
//           id="image"
//           type="file"
//           accept=".jpg,.jpeg,.png"
//           onChange={handleFileChange}
//           className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <br />

//         <button 
//           type="submit"  
//           disabled={!!message || loading}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition disabled:opacity-50"
//         >
//           {loading ? 'Creating Post...' : 'Create'}
//         </button>
//       </form>
//     </div>
//   );
// }

// //new ---

import React, { useState, useContext } from "react";
import { createPost, uploadImage } from "../api/postApi";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { PendingPostContext } from "../context/PendingPostContext";

export default function CreatePost() {
  const [title, setTitle] = useState("");  
  const [content, setContent] = useState(""); 
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  
  const { token, isAdmin } = useContext(AuthContext); 
  const { fetchPendingCount } = useContext(PendingPostContext);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!token) return alert("Please log in to create a post.");
    
    setLoading(true); 
    
    try {
      let imageUrl = null;
      if (file) {
        const uploadRes = await uploadImage(file, token);
        imageUrl = uploadRes.data.imageUrl;
      }

      const postData = {
        title,
        content,
        imageUrl: imageUrl,
      };

      const res = await createPost(postData, token);
      fetchPendingCount(); 

      if (!isAdmin && res.data.msg) {
        setMessage(res.data.msg + ". Redirecting home...");
        setTimeout(() => {
          nav("/");
        }, 3000); 
      } else {
        nav("/");
      }

    } catch (err) {
      console.error(err);
      alert("Failed to create post.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <div className="relative group">
        {/* Subtle glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-10"></div>
        
        <form 
          onSubmit={submit} 
          className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6"
        >
          <div className="mb-2">
            <h2 className="text-3xl font-bold text-white">New Post</h2>
            <p className="text-slate-400">Share your thoughts with the community</p>
          </div>

          {message && (
            <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl animate-pulse">
              {message}
            </div>
          )}
          
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-semibold text-slate-300 ml-1">
              Title
            </label>
            <input
              id="title"
              placeholder="Give your post a catchy title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-3 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="content" className="text-sm font-semibold text-slate-300 ml-1">
              Content
            </label>
            <textarea
              id="content"
              placeholder="What's on your mind?" 
              value={content} 
              onChange={(e) => setContent(e.target.value)} 
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-3 h-48 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="image" className="text-sm font-semibold text-slate-300 ml-1">
              Cover Image
            </label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-700 border-dashed rounded-xl cursor-pointer bg-slate-800/30 hover:bg-slate-800/50 hover:border-indigo-500/50 transition-all">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg className="w-8 h-8 mb-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                  <p className="text-sm text-slate-400">
                    {file ? <span className="text-indigo-400 font-medium">{file.name}</span> : "Click to upload image"}
                  </p>
                </div>
                <input
                  id="image"
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit"  
              disabled={!!message || loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Processing...
                </>
              ) : 'Publish Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}