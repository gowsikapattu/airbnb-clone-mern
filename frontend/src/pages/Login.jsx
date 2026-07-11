import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await axios.post("https://airbnb-clone-mern-xa1s.onrender.com/add-room", roomData)
        {
          email,
          password,
        }
      );

      alert(res.data.message);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.name);

      navigate("/home");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Invalid Email or Password"
      );
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "linear-gradient(rgba(20,20,40,0.45), rgba(20,20,40,0.45)), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-pink-500/20 to-orange-400/20"></div>

      <div className="relative w-[420px] bg-white/20 backdrop-blur-2xl border border-white/30 rounded-3xl shadow-2xl p-8">

        <div className="flex flex-col items-center mb-6">
          <img
            src="https://cdn-icons-png.flaticon.com/512/201/201623.png"
            alt="Logo"
            className="w-16 h-16 mb-3"
          />

          <h1 className="text-4xl font-bold text-white">
            StayScape
          </h1>

          <p className="text-white/90 text-sm mt-2">
            Find your perfect stay anywhere
          </p>
        </div>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 rounded-xl mb-4 bg-white/80 outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 rounded-xl bg-white/80 outline-none focus:ring-2 focus:ring-orange-400"
        />

        <div className="flex justify-between items-center mt-3 mb-6">
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="text-white text-sm hover:text-yellow-300"
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>

          <Link
  to="/forgot-password"
  className="text-white text-sm hover:text-yellow-300"
>
  Forgot Password?
</Link>
        </div>

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-xl text-lg font-bold text-white bg-gradient-to-r from-pink-500 to-orange-400 hover:scale-105 duration-300"
        >
          Login
        </button>

        <p className="text-center text-white mt-6">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-yellow-300 font-bold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;