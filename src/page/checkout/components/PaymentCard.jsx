import { FaCreditCard, FaCalendarAlt } from "react-icons/fa";
import { FaLock } from "react-icons/fa6";

function PaymentCard() {
  return (
    <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-6">

      <h3 className="mb-6 text-xl font-bold text-[#071426]">
        Card Details
      </h3>

      {/* Card Number */}

      <div className="relative mb-5">

        <FaCreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="1234 5678 9012 3456"
          className="h-14 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 outline-none transition focus:border-[#1E63F3]"
        />

      </div>

      {/* Card Holder */}

      <input
        type="text"
        placeholder="Card Holder Name"
        className="mb-5 h-14 w-full rounded-xl border border-gray-200 bg-white px-4 outline-none transition focus:border-[#1E63F3]"
      />

      <div className="grid grid-cols-2 gap-5">

        {/* Expiry */}

        <div className="relative">

          <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="MM/YY"
            className="h-14 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 outline-none transition focus:border-[#1E63F3]"
          />

        </div>

        {/* CVV */}

        <div className="relative">

          <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="password"
            placeholder="CVV"
            className="h-14 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 outline-none transition focus:border-[#1E63F3]"
          />

        </div>

      </div>

      {/* Info */}

      <div className="mt-6 rounded-xl bg-blue-50 p-4">

        <p className="text-sm text-[#1E63F3]">
          🔒 Your payment information is encrypted and completely secure.
        </p>

      </div>

    </div>
  );
}

export default PaymentCard;