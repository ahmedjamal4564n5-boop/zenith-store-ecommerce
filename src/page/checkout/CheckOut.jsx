import { useContext, useState } from "react";
import { CartContext } from "../../componet/context/CartContext";
import Footer from "../../componet/footer/Footer";
import CheckoutForm from "./components/CheckoutForm";
import OrderSummary from "./components/OrderSummary";



function CheckOut() {
  const { cartproved } = useContext(CartContext);

  const [payment, setPayment] = useState("cash");

  const subtotal = cartproved.reduce(
    (acc, item) => acc + item.price * item.quality,
    0
  );

  const shipping = subtotal > 50 ? 0 : 30;

  const total = subtotal + shipping;

  return (
    <>
      <section className="bg-[#F8FAFC] min-h-screen py-12">

        <div className="container mx-auto px-4">

          <div className="mb-10 text-center">

            <h1 className="text-4xl font-bold text-[#071426]">
              Checkout
            </h1>

            <p className="mt-3 text-gray-500">
              Complete your order securely
            </p>

          </div>

          <div className="grid gap-8 lg:grid-cols-3">

            <CheckoutForm
              payment={payment}
              setPayment={setPayment}
            />

            <OrderSummary
              subtotal={subtotal}
              shipping={shipping}
              total={total}
              count={cartproved.length}
            />

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default CheckOut;