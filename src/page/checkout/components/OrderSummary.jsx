import {
  FaLock,
  FaTruck,
  FaRotateLeft,
  FaTag,
} from "react-icons/fa6";

function OrderSummary({
  subtotal,
  shipping,
  total,
  count,
}) {
  return (
    <div className="lg:sticky lg:top-28 h-fit">

      <div className="rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">

        {/* Header */}

        <div className="bg-[#071426] px-7 py-6">

          <h2 className="text-2xl font-bold text-white">
            Order Summary
          </h2>

          <p className="text-sm text-gray-300 mt-1">
            Review your order
          </p>

        </div>

        {/* Body */}

        <div className="p-7">

          <div className="space-y-5">

            <div className="flex justify-between">

              <span className="text-gray-500">
                Products
              </span>

              <span className="font-semibold">
                {count}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-gray-500">
                Subtotal
              </span>

              <span className="font-semibold">
                ${subtotal.toFixed(2)}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-gray-500">
                Shipping
              </span>

              <span className="font-semibold text-green-600">

                {shipping === 0
                  ? "FREE"
                  : `$${shipping}`}

              </span>

            </div>

            <hr />

            <div className="flex justify-between text-2xl font-bold">

              <span>Total</span>

              <span className="text-[#1E63F3]">
                ${total.toFixed(2)}
              </span>

            </div>

          </div>

          {/* Coupon */}

          <div className="mt-8">

            <label className="mb-2 flex items-center gap-2 font-medium">

              <FaTag className="text-[#1E63F3]" />

              Coupon Code

            </label>

            <div className="flex gap-2">

              <input
                placeholder="Enter coupon"
                className="flex-1 h-12 rounded-xl border border-gray-200 px-4 outline-none focus:border-[#1E63F3]"
              />

              <button className="rounded-xl bg-[#1E63F3] px-5 text-white hover:bg-blue-700 duration-300">

                Apply

              </button>

            </div>

          </div>

          {/* Features */}

          <div className="mt-8 space-y-4">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">

                <FaLock className="text-[#1E63F3]" />

              </div>

              <div>

                <h4 className="font-semibold">
                  Secure Payment
                </h4>

                <p className="text-sm text-gray-500">
                  SSL Encrypted Checkout
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">

                <FaTruck className="text-green-600" />

              </div>

              <div>

                <h4 className="font-semibold">
                  Fast Delivery
                </h4>

                <p className="text-sm text-gray-500">
                  Free shipping over $50
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">

                <FaRotateLeft className="text-yellow-600" />

              </div>

              <div>

                <h4 className="font-semibold">
                  Easy Returns
                </h4>

                <p className="text-sm text-gray-500">
                  30 Days Return Policy
                </p>

              </div>

            </div>

          </div>

          {/* Button */}

          <button className="mt-8 h-14 w-full rounded-2xl bg-[#F6B63E] font-bold text-[#071426] hover:bg-yellow-400 duration-300">

            Place Order

          </button>

        </div>

      </div>

    </div>
  );
}

export default OrderSummary;