import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcApplePay,
} from "react-icons/fa";

import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
} from "react-icons/hi2";

import { Link } from "react-router";
import logo from "../../../img/logo2.png";

function Footer() {
  return (
    <footer className="bg-[#071426] text-white mt-4">

      <div className="contaner">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 py-16">

          <div className="lg:col-span-2">

            <img
              src={logo}
              alt="Logo"
              className="w-64"
            />

            <p className="mt-6 text-gray-400 leading-8 max-w-md">
              Discover premium products with unbeatable prices,
              fast shipping and a seamless shopping experience.
            </p>

            <div className="flex gap-4 mt-8">

              <a className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1E63F3] duration-300">
                <FaFacebookF />
              </a>

              <a className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1E63F3] duration-300">
                <FaInstagram />
              </a>

              <a className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1E63F3] duration-300">
                <FaTwitter />
              </a>

              <a className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1E63F3] duration-300">
                <FaLinkedinIn />
              </a>

            </div>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">

              <Link to="/">Home</Link>

              <Link to="/shop">Shop</Link>

              <Link to="/categories">Categories</Link>

              <Link to="/deals">Deals</Link>

              <Link to="/about">About</Link>

              <Link to="/contact">Contact</Link>

            </div>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-6">
              Customer
            </h3>

            <div className="flex flex-col gap-4">

              <Link>My Account</Link>

              <Link>Wishlist</Link>

              <Link>Cart</Link>

              <Link>Privacy Policy</Link>

              <Link>Terms & Conditions</Link>

              <Link>Support</Link>

            </div>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-5 text-gray-300">

              <div className="flex gap-3">

                <HiOutlineMapPin className="text-xl mt-1" />

                <span>
                  Assiut, Egypt
                </span>

              </div>

              <div className="flex gap-3">

                <HiOutlinePhone className="text-xl mt-1" />

                <span>
                  +20 100 000 0000
                </span>

              </div>

              <div className="flex gap-3">

                <HiOutlineEnvelope className="text-xl mt-1" />

                <span>
                  info@zenithstore.com
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="border-t border-white/10">

        <div className="contaner">

          <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-6">

            <p className="text-gray-400 text-center md:text-left">
              © 2026 Zenith Store. All Rights Reserved.
            </p>

            <div className="flex items-center gap-4 text-4xl">

              <FaCcVisa />

              <FaCcMastercard />

              <FaCcPaypal />

              <FaCcApplePay />

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;