// import React, { useState, useContext } from "react";
// import { login as apiLogin } from "../api/authApi";
// import { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useContext(AuthContext);
//   const nav = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await apiLogin({ email, password });
//       const { token, user } = res.data;
//       login(token, user);
//       alert("Login successful!");
//       nav("/");
//     } catch (err) {
//       console.error("Login Error:", err);
//       alert(err.response?.data?.msg || "Login failed");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-[70vh]">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-md rounded-lg p-6 w-full max-w-sm"
//       >
//         <h2 className="text-2xl font-semibold mb-4 text-black-800 text-center">Login</h2>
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
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

//new ----  

import React, { useState, useContext } from "react";
import { login as apiLogin } from "../api/authApi";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiLogin({ email, password });
      const { token, user } = res.data;
      login(token, user);
      nav("/");
    } catch (err) {
      console.error("Login Error:", err);
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="relative w-full max-w-md px-4">
        {/* Decorative Indigo Glow behind the form */}
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl blur opacity-20"></div>
        
        <form
          onSubmit={handleSubmit}
          className="relative bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl p-8 w-full"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
            <p className="text-slate-400 mt-2">Enter your credentials to login</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Email</label>
              <input
                type="email"
                placeholder="email@example.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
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
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-8 bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-900/20 active:scale-[0.98]"
          >
            Login
          </button>

          <p className="text-center text-slate-400 mt-6 text-sm">
            New here?{" "}
            <Link to="/signup" className="text-indigo-400 hover:text-indigo-300 font-medium">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}