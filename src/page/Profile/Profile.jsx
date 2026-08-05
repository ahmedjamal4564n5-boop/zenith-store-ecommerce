import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaHeart,
  FaBoxOpen,
  FaRightFromBracket,
  FaChevronRight,
} from "react-icons/fa6";
import { AuthContext } from "../../componet/context/AuthContext";

function Profile() {
  const navigate = useNavigate();
  const { currentUser, logout } = useContext(AuthContext);

  if (!currentUser) {
    navigate("/login");
    return null;
  }

  const firstLetter = (
    currentUser.FirstName || currentUser.email
  )
    .charAt(0)
    .toUpperCase();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <section className="min-h-screen bg-slate-50 py-16">

      <div className="max-w-4xl mx-auto px-4">


        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col md:flex-row items-center gap-6">

          <div className="w-24 h-24 rounded-full bg-[#1E63F3] text-white text-4xl font-bold flex items-center justify-center">

            {firstLetter}

          </div>

          <div className="flex-1 text-center md:text-left">

            <h1 className="text-3xl font-bold text-[#071426]">

              {currentUser.FirstName} {currentUser.ListName}

            </h1>

            <p className="text-gray-500 mt-2 flex items-center gap-2 justify-center md:justify-start">

              <FaEnvelope />

              {currentUser.email}

            </p>

          </div>

        </div>


        <div className="grid md:grid-cols-2 gap-6 mt-8">

          {/* Information */}

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-7">

            <h2 className="text-xl font-semibold text-[#071426] mb-6">
              Personal Information
            </h2>

            <div className="space-y-6">

              <div>

                <span className="text-gray-500 text-sm">
                  Full Name
                </span>

                <p className="font-semibold mt-1">

                  {currentUser.FirstName} {currentUser.ListName}

                </p>

              </div>

              <div>

                <span className="text-gray-500 text-sm">
                  Email Address
                </span>

                <p className="font-semibold mt-1">
                  {currentUser.email}
                </p>

              </div>

            </div>

          </div>


          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-7">

            <h2 className="text-xl font-semibold text-[#071426] mb-6">
              Quick Actions
            </h2>

            <div className="space-y-3">

              <button
                onClick={() => navigate("/heart")}
                className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 duration-300"
              >
                <div className="flex items-center gap-3">
                  <FaHeart className="text-red-500" />
                  Wishlist
                </div>

                <FaChevronRight />
              </button>

              <button
                onClick={() => navigate("/order")}
                className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 duration-300"
              >
                <div className="flex items-center gap-3">
                  <FaBoxOpen className="text-[#1E63F3]" />
                  My Orders
                </div>

                <FaChevronRight />
              </button>

              <button
                onClick={handleLogout}
                className="w-full mt-5 h-12 rounded-xl border border-red-500 text-red-500 hover:bg-red-500 hover:text-white duration-300 flex items-center justify-center gap-3"
              >
                <FaRightFromBracket />
                Logout
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Profile;