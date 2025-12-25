// // src/components/Navbar.jsx
// import React, { useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";
// import { PendingPostContext } from "../context/PendingPostContext";

// export default function Navbar() {
//   const { user, logout, isAdmin } = useContext(AuthContext);
//   const { pendingCount } = useContext(PendingPostContext);
//   const nav = useNavigate();

//   const handleLogout = () => {
//     logout();
//     nav("/");
//   };

//   return (
//     <nav className="bg-white text-gray-800 p-4 shadow-md">
//       <div className="container mx-auto flex justify-between items-center">
//         <div className="flex items-center space-x-6">
//           <Link to="/" className="text-xl font-bold text-blue-600">Forum</Link>
//           <Link to="/create" className="text-gray-600 hover:text-blue-600">Create Post</Link>

//           {isAdmin && (
//             <Link to="/admin" className="relative text-red-600 font-bold hover:text-red-700">
//               Admin Panel
//               {pendingCount > 0 && (
//                 <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                   {pendingCount}
//                 </span>
//               )}
//             </Link>
//           )}
//         </div>

//         <div className="flex items-center space-x-4">
//           {user ? (
//             <>
//               {/* --- 1. ADD "MY PROFILE" LINK --- */}
//               <Link to="/profile" className="text-gray-600 hover:text-blue-600">
//                 My Profile
//               </Link>
//               <span className="text-gray-700">Hi, {user.username}</span>
//               <button
//                 onClick={handleLogout}
//                 className="bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="text-gray-600 hover:text-blue-600">Login</Link>
//               <Link to="/signup" className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
//                 Signup
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// new ---


import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { PendingPostContext } from "../context/PendingPostContext";

export default function Navbar() {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const { pendingCount } = useContext(PendingPostContext);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/");
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-700 p-4 shadow-2xl">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* Left Side: Logo & Navigation */}
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <span className="bg-indigo-600 px-2 py-1 rounded-lg text-white">F</span>
            <span>Forum</span>
          </Link>
          
          <Link 
            to="/create" 
            className="text-slate-300 font-medium hover:text-indigo-400 transition-colors duration-200"
          >
            Create Post
          </Link>

          {isAdmin && (
            <Link to="/admin" className="relative flex items-center gap-1 text-rose-400 font-semibold hover:text-rose-300 transition-colors duration-200">
              Admin Panel
              {pendingCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-[10px] text-white ring-2 ring-slate-900">
                  {pendingCount}
                </span>
              )}
            </Link>
          )}
        </div>

        {/* Right Side: User Actions */}
        <div className="flex items-center space-x-6">
          {user ? (
            <>
              <Link 
                to="/profile" 
                className="text-slate-300 font-medium hover:text-indigo-400 transition-colors duration-200"
              >
                My Profile
              </Link>
              
              <div className="flex items-center gap-3 border-l border-slate-700 pl-6">
                <span className="text-slate-400 text-sm">
                  Hi, <span className="text-white font-semibold">{user.username}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-slate-800 text-slate-200 px-4 py-1.5 rounded-lg border border-slate-600 hover:bg-rose-600 hover:border-rose-500 hover:text-white transition-all duration-300 text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="text-slate-300 font-medium hover:text-white transition-colors duration-200"
              >
                Login
              </Link>
              <Link 
                to="/signup" 
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-500 hover:shadow-[0_0_15px_rgba(79,70,229,0.4)] transition-all duration-300"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}