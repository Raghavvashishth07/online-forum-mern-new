// // src/App.jsx
// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import PostPage from "./pages/PostPage";
// import CreatePost from "./pages/CreatePost";
// import ProtectedRoute from "./components/ProtectedRoute";
// import AdminDashboard from "./pages/AdminDashboard";
// import AdminRoute from "./components/AdminRoute";
// import EditPost from "./pages/EditPost";
// import { PendingPostProvider } from "./context/PendingPostContext";
// import ProfilePage from "./pages/ProfilePage"; // <-- 1. IMPORT NEW PAGE

// export default function App() {
//   return (
//     <PendingPostProvider>
//       <Navbar />
//       <div style={{ padding: 12 }}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />

//           <Route element={<ProtectedRoute />}>
//             <Route path="/posts/:id" element={<PostPage />} />
//             <Route path="/create" element={<CreatePost />} />
//             <Route path="/edit/:id" element={<EditPost />} />
//             <Route path="/profile" element={<ProfilePage />} /> {/* <-- 2. ADD NEW ROUTE */}
//           </Route>
          
//           <Route 
//             path="/admin" 
//             element={<AdminRoute><AdminDashboard /></AdminRoute>} 
//           />
//         </Routes>
//       </div>
//     </PendingPostProvider>
//   );
// }

//new --- 

import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PostPage from "./pages/PostPage";
import CreatePost from "./pages/CreatePost";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import EditPost from "./pages/EditPost";
import { PendingPostProvider } from "./context/PendingPostContext";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  return (
    <PendingPostProvider>
      {/* We removed the inline style padding and used Tailwind classes 
          to ensure the content is centered and looks professional on all screens.
      */}
      <div className="min-h-screen text-slate-200">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/posts/:id" element={<PostPage />} />
              <Route path="/create" element={<CreatePost />} />
              <Route path="/edit/:id" element={<EditPost />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>
            
            <Route 
              path="/admin" 
              element={<AdminRoute><AdminDashboard /></AdminRoute>} 
            />
          </Routes>
        </main>
      </div>
    </PendingPostProvider>
  );
}