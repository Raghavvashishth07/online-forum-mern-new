// src/pages/EditPost.jsx
import React, { useState, useEffect, useContext } from "react";
// 1. Import 'uploadImage'
import { getPost, updatePost, uploadImage } from "../api/postApi";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

// 2. We can add this back for the logic
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function EditPost() {
  const { id } = useParams();
  const [title, setTitle] = useState("");  
  const [content, setContent] = useState(""); 
  const [currentImage, setCurrentImage] = useState(""); // URL of old image
  const [newFile, setNewFile] = useState(null); // 3. Renamed to 'newFile'
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); // 4. Added loading state
  const nav = useNavigate();
  const { token } = useContext(AuthContext); 

  useEffect(() => {
    const loadPost = async () => {
      try {
        const res = await getPost(id);
        setTitle(res.data.title);
        setContent(res.data.content);
        setCurrentImage(res.data.imageUrl); // This is the full Cloudinary URL or old path
      } catch (err) {
        console.error("Failed to load post", err);
        nav("/");
      }
    };
    loadPost();
  }, [id, nav]);

  const handleFileChange = (e) => {
    setNewFile(e.target.files[0]); // 5. Set the new file
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!token) return alert("Please log in.");
    
    setLoading(true); // 6. Set loading
    
    try {
      let imageUrl = currentImage; // Start with the old image URL

      // 7. If user selected a new file, upload it to Cloudinary
      if (newFile) {
        const uploadRes = await uploadImage(newFile, token);
        imageUrl = uploadRes.data.imageUrl; // Get the new URL
      }

      // 8. Update the post with JSON data
      const postData = {
        title,
        content,
        imageUrl: imageUrl, // Send the final URL (new or old)
      };

      await updatePost(id, postData, token); // Send JSON
      setLoading(false);
      setMessage("Post updated successfully! Redirecting...");
      setTimeout(() => {
        nav(`/posts/${id}`);
      }, 2000);

    } catch (err) {
      console.error(err);
      alert("Failed to update post.");
      setLoading(false); // 9. Stop loading on error
    }
  };

  // 10. This logic correctly determines the display URL
  let displayImageUrl = null;
  if (currentImage) {
    if (currentImage.startsWith('http')) {
      displayImageUrl = currentImage; // Cloudinary link
    } else {
      displayImageUrl = `${API_URL}${currentImage}`; // Old local link
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
      <form onSubmit={submit} className="space-y-4">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Edit Post</h2>
        
        {message && (
          <div className="p-3 bg-green-100 text-green-800 rounded-lg">
            {message}
          </div>
        )}

        {/* ... (title and content inputs are unchanged) ... */}
        <label htmlFor="title">Title</label>
        <input
          id="title"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />
        <label htmlFor="content">Body</label>
        <textarea
          id="content"
          placeholder="Body" 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
          className="w-full border border-gray-300 rounded-md p-2 h-40 focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />
        
        <label>Current Image</label>
        {/* 11. Use the 'displayImageUrl' for the <img> src */}
        {displayImageUrl ? (
          <img 
            src={displayImageUrl} 
            alt="Current post"
            className="w-full max-h-60 object-cover rounded-md"
          />
        ) : (
          <p className="text-gray-500 text-sm">No current image.</p>
        )}


        <label htmlFor="image">Replace Image (Optional)</label>
        <input
          id="image"
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={handleFileChange}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <br />

        <button 
          type="submit"  
          disabled={!!message || loading} // 12. Disable on load
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition disabled:opacity-50"
        >
          {loading ? 'Updating...' : 'Update Post'}
        </button>
      </form>
    </div>
  );
}