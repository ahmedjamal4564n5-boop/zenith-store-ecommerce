import React from "react";
import Footer from "../../componet/footer/Footer";
import {
  FaPaperPlane,
  FaLocationDot,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

function Contact() {
  return (
    <>
      <section className="bg-slate-50 min-h-screen py-14">

        <div className="container mx-auto px-4">

          {/* Title */}

          <div className="text-center mb-12">

            <span className="text-[#F6B63E] text-3xl">✉</span>

            <h1 className="text-5xl font-bold text-[#071426] mt-3">
              Contact Us
            </h1>

            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              We'd love to hear from you. Send us a message and we'll respond
              as soon as possible.
            </p>

          </div>

          {/* Content */}

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Left */}

            <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg border border-gray-100 p-8">

              <div className="flex items-center gap-3 mb-8">

                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl">
                  <FaPaperPlane />
                </div>

                <div>

                  <h2 className="text-2xl font-bold text-[#071426]">
                    Send Us a Message
                  </h2>

                  <p className="text-gray-500">
                    Fill out the form below and we'll get back to you.
                  </p>

                </div>

              </div>

              <form className="space-y-6">

                <div className="grid md:grid-cols-2 gap-5">

                  <div>

                    <label className="font-medium text-[#071426]">
                      Your Name
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full h-14 mt-2 rounded-xl border border-gray-200 px-4 outline-none focus:border-blue-600"
                    />

                  </div>

                  <div>

                    <label className="font-medium text-[#071426]">
                      Email Address
                    </label>

                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full h-14 mt-2 rounded-xl border border-gray-200 px-4 outline-none focus:border-blue-600"
                    />

                  </div>

                </div>

                <div>

                  <label className="font-medium text-[#071426]">
                    Subject
                  </label>

                  <select className="w-full h-14 mt-2 rounded-xl border border-gray-200 px-4 outline-none focus:border-blue-600">

                    <option>Select a subject</option>

                    <option>Support</option>

                    <option>Order</option>

                    <option>General Question</option>

                  </select>

                </div>

                <div>

                  <label className="font-medium text-[#071426]">
                    Message
                  </label>

                  <textarea
                    rows="6"
                    placeholder="Type your message here..."
                    className="w-full mt-2 rounded-xl border border-gray-200 p-4 outline-none resize-none focus:border-blue-600"
                  ></textarea>

                </div>

                <button className="w-full h-14 rounded-xl bg-gradient-to-r from-[#1E63F3] to-blue-500 text-white font-semibold text-lg hover:opacity-90 duration-300">

                  Send Message

                </button>

                <p className="text-center text-gray-500 text-sm">

                  🔒 Your information is safe with us. We never share your data.

                </p>

              </form>

            </div>

            {/* Right */}

            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 h-fit">

              <div className="flex items-center gap-3 mb-8">

                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl">
                  ℹ
                </div>

                <div>

                  <h2 className="text-2xl font-bold text-[#071426]">
                    Contact Information
                  </h2>

                  <p className="text-gray-500">
                    Here's how you can reach us.
                  </p>

                </div>

              </div>

              <div className="space-y-6">

                <div className="flex gap-4">

                  <FaLocationDot className="text-blue-600 text-xl mt-1" />

                  <div>

                    <h4 className="font-semibold">Address</h4>

                    <p className="text-gray-500">
                      Assiut, Egypt
                    </p>

                  </div>

                </div>

                <div className="flex gap-4">

                  <FaPhone className="text-blue-600 text-xl mt-1" />

                  <div>

                    <h4 className="font-semibold">Phone</h4>

                    <p className="text-gray-500">
                      +20 100 000 0000
                    </p>

                  </div>

                </div>

                <div className="flex gap-4">

                  <FaEnvelope className="text-blue-600 text-xl mt-1" />

                  <div>

                    <h4 className="font-semibold">Email</h4>

                    <p className="text-gray-500">
                      info@zenithstore.com
                    </p>

                  </div>

                </div>

                <div className="flex gap-4">

                  <FaClock className="text-blue-600 text-xl mt-1" />

                  <div>

                    <h4 className="font-semibold">Working Hours</h4>

                    <p className="text-gray-500">
                      Saturday - Thursday
                    </p>

                    <p className="text-gray-500">
                      9:00 AM - 6:00 PM
                    </p>

                  </div>

                </div>

              </div>

              <hr className="my-8" />

              <h3 className="font-bold text-xl mb-5">

                Follow Us

              </h3>

              <div className="flex gap-4">

                <a className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:scale-110 duration-300">
                  <FaFacebookF />
                </a>

                <a className="w-12 h-12 rounded-full bg-pink-500 text-white flex items-center justify-center hover:scale-110 duration-300">
                  <FaInstagram />
                </a>

                <a className="w-12 h-12 rounded-full bg-sky-500 text-white flex items-center justify-center hover:scale-110 duration-300">
                  <FaTwitter />
                </a>

                <a className="w-12 h-12 rounded-full bg-blue-700 text-white flex items-center justify-center hover:scale-110 duration-300">
                  <FaLinkedinIn />
                </a>

              </div>

            </div>

          </div>

        
        </div>

      </section>

      <Footer />
    </>
  );
}

export default Contact;