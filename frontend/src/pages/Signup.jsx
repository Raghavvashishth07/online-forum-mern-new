// // components/Signup.jsx

// // --- 1. Import useContext and AuthContext ---
// import React, { useState, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// // -------------------------------------------

// import { register as apiRegister } from "../api/authApi";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const nav = useNavigate();

//   // --- 2. Get the login function from context ---
//   const { login } = useContext(AuthContext);
//   // ------------------------------------------

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await apiRegister({ username, email, password });
      
//       // --- 3. FIX IS HERE ---
//       // The response 'res.data' now has { msg, token, user }
      
//       // Use the context to log the user in
//       login(res.data.token, res.data.user);
      
//       // Redirect to home page instead of login
//       nav("/"); 
//       // --------------------

//     } catch (err) {
//       console.error("Signup Error:", err);
//       alert(err.response?.data?.msg || "Signup failed");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-[70vh]">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-md rounded-lg p-6 w-full max-w-sm"
//       >
//         <h2 className="text-2xl font-semibold mb-4 text-gray-800 text-center">Sign Up</h2>
//         <input
//           placeholder="Username"
//           className="w-full mb-3 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full mb-3 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full mb-4 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button
//           type="submit"
//           className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium transition"
//         >
//           Register
//         </button>
//       </form>
//     </div>
//   );
// }

//new ---- 

import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { register as apiRegister } from "../api/authApi";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiRegister({ username, email, password });
      // res.data has { msg, token, user }
      login(res.data.token, res.data.user);
      nav("/"); 
    } catch (err) {
      console.error("Signup Error:", err);
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[85vh]">
      <div className="relative w-full max-w-md px-4 group">
        {/* Emerald Glow behind the form */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        
        <form
          onSubmit={handleSubmit}
          className="relative bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl p-8 w-full"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Create Account</h2>
            <p className="text-slate-400 mt-2">Join our community today</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Username</label>
              <input
                type="text"
                placeholder="Enter username"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-8 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold text-lg shadow-lg shadow-emerald-900/20 transition-all active:scale-[0.98]"
          >
            Register
          </button>

          <p className="text-center text-slate-400 mt-6 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}