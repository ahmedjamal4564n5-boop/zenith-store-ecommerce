import { useContext } from "react";
import { CartContext } from "../../componet/context/CartContext";
import Footer from "../../componet/footer/Footer";
import Prodect from "../../componet/slidePrudect/Prodect";
import { FaHeart, FaBookmark } from "react-icons/fa6";
import { Link } from "react-router";

function PageHeart() {
  const { heartproved } = useContext(CartContext);

  return (
    <>
      <section className="bg-slate-50 min-h-screen py-12">

        <div className="container mx-auto px-4">

          {/* Hero */}

          <div className="text-center mb-10">

            <FaHeart className="mx-auto text-5xl text-blue-600 mb-4" />

            <h1 className="text-5xl font-bold text-[#071426]">
              My Wishlist
            </h1>

            <p className="text-gray-500 mt-3">
              Save your favorite products and shop them anytime.
            </p>

          </div>

          {/* Top Card */}

          <div className="bg-white rounded-3xl shadow-md p-6 flex flex-col md:flex-row justify-between items-center gap-5 mb-10">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl">
                <FaBookmark />
              </div>

              <div>

                <h3 className="font-bold text-xl">
                  {heartproved.length} Items Saved
                </h3>

                <p className="text-gray-500">
                  You have {heartproved.length} products in your wishlist
                </p>

              </div>

            </div>

            <select className="border rounded-xl px-5 py-3 outline-none">
              <option>Recently Added</option>
              <option>Price Low</option>
              <option>Price High</option>
              <option>Name</option>
            </select>

          </div>

          {/* Products */}

          {heartproved.length === 0 ? (

            <div className="bg-white rounded-3xl shadow-lg p-20 text-center">

              <FaHeart className="mx-auto text-6xl text-gray-300 mb-6" />

              <h2 className="text-3xl font-bold text-[#071426]">
                Your Wishlist is Empty
              </h2>

              <p className="text-gray-500 mt-3">
                Looks like you haven't saved any products yet.
              </p>

              <Link
                to="/shop"
                className="inline-block mt-8 px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 duration-300"
              >
                Continue Shopping
              </Link>

            </div>

          ) : (

            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                {heartproved.map((item) => (
                  <Prodect
                    key={item.id}
                    item={item}
                  />
                ))}

              </div>

              {/* Bottom CTA */}

              <div className="bg-white rounded-3xl shadow-md mt-12 p-8 flex flex-col md:flex-row items-center justify-between gap-5">

                <div>

                  <h2 className="text-2xl font-bold text-[#071426]">
                    Don't see what you like?
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Discover more amazing products in our store.
                  </p>

                </div>

                <Link
                  to="/shop"
                  className="px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 duration-300"
                >
                  Continue Shopping →
                </Link>

              </div>

              {/* Features */}

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

                <div className="bg-white rounded-2xl shadow p-6 text-center">
                  🚚
                  <h3 className="font-bold mt-3">
                    Fast Delivery
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Get your order quickly
                  </p>
                </div>

                <div className="bg-white rounded-2xl shadow p-6 text-center">
                  🔒
                  <h3 className="font-bold mt-3">
                    Secure Payments
                  </h3>
                  <p className="text-gray-500 text-sm">
                    100% secure checkout
                  </p>
                </div>

                <div className="bg-white rounded-2xl shadow p-6 text-center">
                  🎧
                  <h3 className="font-bold mt-3">
                    24/7 Support
                  </h3>
                  <p className="text-gray-500 text-sm">
                    We're here to help
                  </p>
                </div>

                <div className="bg-white rounded-2xl shadow p-6 text-center">
                  ↩
                  <h3 className="font-bold mt-3">
                    Easy Returns
                  </h3>
                  <p className="text-gray-500 text-sm">
                    30 Days Return Policy
                  </p>
                </div>

              </div>
            </>
          )}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default PageHeart;