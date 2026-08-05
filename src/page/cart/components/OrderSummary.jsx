import { Link } from "react-router";
import {
  FaShieldAlt,
  FaTruck,
  FaUndoAlt,
} from "react-icons/fa";

function OrderSummary({
  subtotal,
  shipping,
  discount,
  total,
}) {
  return (
    <div className="sticky top-28">

      <div className="rounded-3xl bg-white border border-gray-100 shadow-sm p-7">

        <h2 className="text-2xl font-bold text-[#071426] mb-8">
          Order Summary
        </h2>

        <div className="space-y-5">

          <div className="flex justify-between text-gray-500">

            <span>Subtotal</span>

            <span className="font-semibold text-[#071426]">
              ${subtotal.toFixed(2)}
            </span>

          </div>

          <div className="flex justify-between text-gray-500">

            <span>Shipping</span>

            <span className="font-semibold">

              {shipping === 0 ? (
                <span className="text-green-600">
                  FREE
                </span>
              ) : (
                `$${shipping.toFixed(2)}`
              )}

            </span>

          </div>

          <div className="flex justify-between text-gray-500">

            <span>Discount</span>

            <span className="text-red-500 font-semibold">
              -${discount.toFixed(2)}
            </span>

          </div>

          <hr className="my-5" />

          <div className="flex justify-between">

            <span className="text-xl font-bold text-[#071426]">
              Total
            </span>

            <span className="text-3xl font-bold text-[#1E63F3]">
              ${total.toFixed(2)}
            </span>

          </div>

        </div>


        <Link to="/order">

          <button className="mt-8 w-full h-14 rounded-2xl bg-[#F6B63E] text-[#071426] font-bold hover:bg-yellow-400 duration-300">

            Proceed to Checkout

          </button>

        </Link>


        <Link
          to="/shop"
          className="mt-4 block text-center text-[#1E63F3] hover:underline"
        >
          Continue Shopping
        </Link>


        <div className="mt-10 space-y-4 border-t pt-6">

          <div className="flex items-center gap-3 text-gray-600">

            <FaShieldAlt className="text-[#1E63F3]" />

            <span>100% Secure Checkout</span>

          </div>

          <div className="flex items-center gap-3 text-gray-600">

            <FaTruck className="text-[#1E63F3]" />

            <span>Free Shipping Over $50</span>

          </div>

          <div className="flex items-center gap-3 text-gray-600">

            <FaUndoAlt className="text-[#1E63F3]" />

            <span>30 Days Easy Return</span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default OrderSummary;