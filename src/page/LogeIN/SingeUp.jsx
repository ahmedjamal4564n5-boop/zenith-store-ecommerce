import React, { useState } from "react";
import img from "../../../img/logo2.png";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../componet/context/AuthContext";
function SingeUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

const navigate = useNavigate();
const { login } = useContext(AuthContext);
  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const fixedEmail = email.trim().toLowerCase();

    const user = users.find((u) => u.email === fixedEmail);

    if (!user) {
      setError("الإيميل غير مسجل");
      return;
    }

    if (user.password !== password) {
      setError("الباسورد غير صحيح");
      return;
    }

    login(user);

setEmail("");
setPassword("");

navigate("/");
  }
  return (
  <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center px-4 py-10">

    <div className="w-full max-w-md">

      <Link to="/" className="flex justify-center mb-8">
        <img src={img} alt="Zenith" className="w-44" />
      </Link>

      <div className="bg-white rounded-[30px] shadow-2xl border border-gray-100 p-8">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-[#071426] mt-4">
            Login
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue shopping
          </p>

        </div>

        <form
          onSubmit={handleLogin}
          autoComplete="off"
          className="space-y-5"
        >

          <input
            type="email"
            autoComplete="off"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-14 rounded-xl border border-gray-200 px-5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            type="password"
            autoComplete="off"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-14 rounded-xl border border-gray-200 px-5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between">

            <label className="flex items-center gap-2 text-gray-600">

              <input
                type="checkbox"
                className="accent-blue-600"
              />

              Remember me

            </label>

            <button
              type="button"
              className="text-blue-600 hover:underline text-sm"
            >
              Forgot Password?
            </button>

          </div>

          <button
            type="submit"
            className="w-full h-14 rounded-xl bg-[#F6B63E] text-[#071426] font-bold text-lg hover:bg-yellow-400 duration-300 shadow-lg"
          >
            Login
          </button>

          <div className="relative my-6">

            <hr />

            <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-gray-400">
              OR
            </span>

          </div>

          <button
            type="button"
            className="w-full h-14 rounded-xl border border-gray-200 flex items-center justify-center gap-3 hover:bg-gray-50 duration-300"
          >

            <FcGoogle className="text-2xl" />

            Continue with Google

          </button>

          <p className="text-center mt-8 text-gray-500">

            Don't have an account?

            <Link
              to="/register"
              className="text-blue-600 font-semibold ml-2"
            >
              Register
            </Link>

          </p>

        </form>

      </div>

    </div>

  </section>
);

}

export default SingeUp;
