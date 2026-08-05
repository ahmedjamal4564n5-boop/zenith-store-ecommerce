import { FaCreditCard, FaLocationDot, FaMoneyBillWave, FaPaypal, FaUser } from "react-icons/fa6";
import PaymentCard from "./PaymentCard";

function CheckoutForm({ payment, setPayment }) {
  return (
    <div className="space-y-7 lg:col-span-2">

      {/* Contact */}

      <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm">

        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-[#071426]">
          <FaUser className="text-[#1E63F3]" />
          Contact Information
        </h2>

        <div className="grid gap-5 md:grid-cols-2">

          <input
            type="text"
            placeholder="First Name"
            className="h-14 rounded-xl border border-gray-200 px-4 outline-none focus:border-[#1E63F3]"
          />

          <input
            type="text"
            placeholder="Last Name"
            className="h-14 rounded-xl border border-gray-200 px-4 outline-none focus:border-[#1E63F3]"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="h-14 rounded-xl border border-gray-200 px-4 outline-none focus:border-[#1E63F3] md:col-span-2"
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="h-14 rounded-xl border border-gray-200 px-4 outline-none focus:border-[#1E63F3] md:col-span-2"
          />

        </div>

      </div>

      {/* Shipping */}

      <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm">

        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-[#071426]">
          <FaLocationDot className="text-[#1E63F3]" />
          Shipping Address
        </h2>

        <div className="space-y-5">

          <input
            placeholder="Street Address"
            className="h-14 w-full rounded-xl border border-gray-200 px-4 outline-none focus:border-[#1E63F3]"
          />

          <input
            placeholder="Apartment / Suite"
            className="h-14 w-full rounded-xl border border-gray-200 px-4 outline-none focus:border-[#1E63F3]"
          />

          <div className="grid gap-5 md:grid-cols-2">

            <input
              placeholder="City"
              className="h-14 rounded-xl border border-gray-200 px-4 outline-none focus:border-[#1E63F3]"
            />

            <input
              placeholder="ZIP Code"
              className="h-14 rounded-xl border border-gray-200 px-4 outline-none focus:border-[#1E63F3]"
            />

          </div>

        </div>

      </div>

      {/* Payment */}

      <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm">

        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-[#071426]">
          <FaCreditCard className="text-[#1E63F3]" />
          Payment Method
        </h2>

        <div className="grid gap-4 md:grid-cols-3">

          <label
            onClick={() => setPayment("cash")}
            className={`cursor-pointer rounded-2xl border p-5 transition ${
              payment === "cash"
                ? "border-[#1E63F3] bg-blue-50"
                : "border-gray-200"
            }`}
          >
            <FaMoneyBillWave className="mb-3 text-3xl text-[#1E63F3]" />

            <h3 className="font-semibold">Cash</h3>

            <p className="mt-1 text-sm text-gray-500">
              Pay on delivery
            </p>
          </label>

          <label
            onClick={() => setPayment("card")}
            className={`cursor-pointer rounded-2xl border p-5 transition ${
              payment === "card"
                ? "border-[#1E63F3] bg-blue-50"
                : "border-gray-200"
            }`}
          >
            <FaCreditCard className="mb-3 text-3xl text-[#1E63F3]" />

            <h3 className="font-semibold">Credit Card</h3>

            <p className="mt-1 text-sm text-gray-500">
              Visa / Mastercard
            </p>
          </label>

          <label
            onClick={() => setPayment("paypal")}
            className={`cursor-pointer rounded-2xl border p-5 transition ${
              payment === "paypal"
                ? "border-[#1E63F3] bg-blue-50"
                : "border-gray-200"
            }`}
          >
            <FaPaypal className="mb-3 text-3xl text-[#1E63F3]" />

            <h3 className="font-semibold">PayPal</h3>

            <p className="mt-1 text-sm text-gray-500">
              Secure Payment
            </p>
          </label>

        </div>

        {payment === "card" && <PaymentCard />}

        {payment === "paypal" && (
          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
            You will be redirected to PayPal after clicking
            <strong> Place Order</strong>.
          </div>
        )}

      </div>

    </div>
  );
}

export default CheckoutForm;