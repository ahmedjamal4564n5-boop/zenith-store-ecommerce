/* eslint-disable react-hooks/set-state-in-effect */
import { useContext, useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

import {
  FaRegHeart,
  FaRegUser,
  FaSearch,
} from "react-icons/fa";

import {
  HiOutlineShoppingBag,
  HiOutlineBars3,
  HiOutlineXMark,
} from "react-icons/hi2";

import { BiChevronDown } from "react-icons/bi";

import logo from "../../../img/logo2.png";
import Search from "./Search";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

const navLinks = [
  { title: "Home", link: "/" },
  { title: "Shop", link: "/shop" },
  { title: "Categories", link: "/categories" },
  { title: "Today's Deals", link: "/today-deals" },
  { title: "Contact", link: "/contact" },
];

function Header() {
  const location = useLocation();
  const { currentUser } = useContext(AuthContext);
  const { cartproved, heartproved } = useContext(CartContext);

  const [categories, setCategories] = useState([]);
  const [showCategories, setShowCategories] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  useEffect(() => {
    setShowCategories(false);
    setMobileMenu(false);
  }, [location]);

  return (
    <>
    

      <header className="fixed top-0 left-0 right-0 z-50 bg-[#071426] border-b border-white/10 ">

        <div className="mx-auto max-w-[1450px] px-4 lg:px-8">

          <div className="h-[88px] flex items-center justify-between">


            <div className="flex items-center gap-8">

              {/*=== Mobile Menu=== */}

              <button
                onClick={() => setMobileMenu(true)}
                className="lg:hidden text-white text-3xl hover:text-[#F6B63E] transition"
              >
                <HiOutlineBars3 />
              </button>


              <Link
                to="/"
                className="shrink-0"
              >
                <img
                  src={logo}
                  alt="Zenith Store logo"
                  className="lg:w-48 w-40 h-16 object-contain "
                />
              </Link>

            </div>

            {/* ================= SEARCH ================= */}

            <div className="hidden md:flex flex-1 max-w-3xl mx-8">

              <Search />

            </div>

            {/* ================= RIGHT ================= */}

            <div className="flex items-center gap-6">


              <Link
                to="/heart"
                className="relative text-white hover:text-[#F6B63E] transition"
              >

                <FaRegHeart className="text-2xl" />

                <span className="absolute -top-2 -right-2 bg-[#2563EB] w-5 h-5 rounded-full text-[11px] flex items-center justify-center">

                  {heartproved.length}

                </span>

              </Link>


              <Link
                to="/cart"
                className="relative text-white hover:text-[#F6B63E] transition"
              >

                <HiOutlineShoppingBag className="text-[27px]" />

                <span className="absolute -top-2 -right-2 bg-[#2563EB] w-5 h-5 rounded-full text-[11px] flex items-center justify-center">

                  {cartproved.length}

                </span>

              </Link>


            {currentUser ? (
  <Link
    to="/profile"
    className="hidden lg:flex items-center gap-3 text-white hover:text-[#F6B63E] transition"
  >
    <div className="w-10 h-10 rounded-full bg-[#F6B63E] text-[#071426] flex items-center justify-center font-bold">
      {(currentUser.FirstName || currentUser.email)
        .charAt(0)
        .toUpperCase()}
    </div>

    <div className="leading-tight">
      <p className="text-xs text-gray-300">
        Welcome
      </p>

      <p className="font-semibold">
        {currentUser.FirstName}
      </p>
    </div>
  </Link>
) : (
  <Link
    to="/login"
    className="hidden lg:flex items-center gap-2 text-white hover:text-[#F6B63E] transition"
  >
    <FaRegUser />
    <span className="text-sm font-medium">
      Login / Register
    </span>
  </Link>
)}

            </div>

          </div>


          <div className="md:hidden pb-4">

            <Search />

          </div>

          <div className="hidden lg:flex h-16 border-t border-white/10 items-center justify-between">


            <div className="flex items-center gap-10">


              <div className="relative">

                <button
                  onClick={() => setShowCategories(!showCategories)}
                  className="flex items-center gap-2 text-white font-medium hover:text-[#F6B63E] transition s"
                >
                  <HiOutlineBars3 className="text-xl" />

                  <span>Browse Categories</span>

                  <BiChevronDown
                    className={`duration-300 ${
                      showCategories ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showCategories && (
                  <div className="absolute top-[58px] left-0 w-72 rounded-2xl bg-white shadow-2xl overflow-hidden z-[99] h-80 overflow-y-auto">

                    <div className="py-2">

                      {categories.map((item) => {

                        const slug =
                          typeof item === "string"
                            ? item
                            : item.slug;

                        const name =
                          typeof item === "string"
                            ? item
                            : item.name;

                        return (
                          <Link
                            key={slug}
                            to={`/category/${slug}`}
                            className="block px-6 py-3 capitalize hover:bg-gray-100 transition"
                          >
                            {name}
                          </Link>
                        );

                      })}

                    </div>

                  </div>
                )}

              </div>


              <nav className="flex items-center gap-8">

                {navLinks.map((item) => (

                  <Link
                    key={item.link}
                    to={item.link}
                    className={`relative text-sm font-medium duration-300 after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:bg-[#F6B63E] after:duration-300 ${
                      location.pathname === item.link
                        ? "text-[#F6B63E] after:w-full"
                        : "text-white hover:text-[#F6B63E] after:w-0 hover:after:w-full"
                    }`}
                  >
                    {item.title}
                  </Link>

                ))}

              </nav>

            </div>


            <div className="flex items-center gap-2 rounded-full bg-[#0E1C36] px-5 py-2 text-sm font-semibold text-[#F6B63E]">

              🚚

              <span>Free Shipping Over $50</span>

            </div>

          </div>

        </div>

      <div
          className={`fixed left-0 top-0 h-screen w-[320px] bg-[#071426] transition-transform duration-300 overflow-y-auto ${
          mobileMenu
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      >


        <div
          onClick={() => setMobileMenu(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />


        <aside
          className={`absolute left-0 top-0 h-full w-[320px] bg-[#071426] transition-transform duration-300 ${
            mobileMenu
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
        >


          <div className="flex items-center justify-between p-5 border-b border-white/10">

            <img
              src={logo}
              alt="Zenith Store"
              className="h-10"
            />

            <button
              onClick={() => setMobileMenu(false)}
              className="text-white text-3xl hover:text-[#F6B63E]"
            >
              <HiOutlineXMark />
            </button>

          </div>

          <div className="overflow-y-auto h-[calc(100%-80px)] p-5">



            {currentUser ? (
  <Link
    to="/profile"
    onClick={() => setMobileMenu(false)}
    className="flex items-center gap-3 rounded-xl border border-white/10 p-4 text-white"
  >
    <div className="w-10 h-10 rounded-full bg-[#F6B63E] text-[#071426] flex items-center justify-center font-bold">
      {(currentUser.FirstName || currentUser.email)
        .charAt(0)
        .toUpperCase()}
    </div>

    <div>
      <p className="font-semibold">
        {currentUser.FirstName}
      </p>

      <p className="text-xs text-gray-400">
        My Profile
      </p>
    </div>
  </Link>
) : (
  <Link
    to="/login"
    onClick={() => setMobileMenu(false)}
    className="flex items-center gap-3 rounded-xl border border-white/10 p-4 text-white hover:bg-white/5"
  >
    <FaRegUser />
    <span>Login / Register</span>
  </Link>
)}


            <Link
              to="/heart"
              onClick={() => setMobileMenu(false)}
              className="mt-6 flex items-center justify-between border-b border-white/10 py-4 text-white"
            >

              <div className="flex items-center gap-3">

                <FaRegHeart />

                Wishlist

              </div>

              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-xs">

                {heartproved.length}

              </span>

            </Link>


            <Link
              to="/cart"
              onClick={() => setMobileMenu(false)}
              className="flex items-center justify-between border-b border-white/10 py-4 text-white"
            >

              <div className="flex items-center gap-3">

                <HiOutlineShoppingBag />

                Cart

              </div>

              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-xs">

                {cartproved.length}

              </span>

            </Link>

            {/* Navigation */}

            <h3 className="mt-8 mb-3 text-xs uppercase tracking-widest text-[#F6B63E]">

              Navigation

            </h3>

            <div className="flex flex-col">

              {navLinks.map((item) => (

                <Link
                  key={item.link}
                  to={item.link}
                  onClick={() => setMobileMenu(false)}
                  className={`border-b border-white/10 py-4 ${
                    location.pathname === item.link
                      ? "text-[#F6B63E]"
                      : "text-white"
                  }`}
                >
                  {item.title}
                </Link>

              ))}

            </div>

            {/* Categories */}

            <h3 className="mt-8 mb-3 text-xs uppercase tracking-widest text-[#F6B63E]">

              Categories

            </h3>

            <div className="flex flex-col">

              {categories.map((item) => {

                const slug =
                  typeof item === "string"
                    ? item
                    : item.slug;

                const name =
                  typeof item === "string"
                    ? item
                    : item.name;

                return (

                  <Link
                    key={slug}
                    to={`/category/${slug}`}
                    onClick={() => setMobileMenu(false)}
                    className="border-b border-white/10 py-4 capitalize text-white"
                  >
                    {name}
                  </Link>

                );

              })}

            </div>

            {/* Banner */}

            <div className="mt-8 rounded-2xl bg-[#F6B63E] p-5 text-center text-[#071426]">

              <h4 className="text-lg font-bold">

                🚚 Free Shipping

              </h4>

              <p className="mt-2 text-sm">

                On orders over $50

              </p>

            </div>

          </div>

        </aside>

      </div>
            </header>
    </>
  );
}

export default Header;