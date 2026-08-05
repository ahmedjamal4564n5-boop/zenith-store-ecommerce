import React, { useContext } from "react";
import { CartContext } from "../../componet/context/CartContext";
import Footer from "../../componet/footer/Footer";

import CartItem from "./components/CartItem";
import OrderSummary from "./components/OrderSummary";

function PageCart() {
  const {
    cartproved,
    ransertQuality,
    ransertQualityMinus,
    deletClick,
  } = useContext(CartContext);

  const subtotal = cartproved.reduce(
    (acc, item) => acc + item.price * item.quality,
    0
  );

  const shipping = subtotal >= 50 ? 0 : 10;

  const discount = subtotal >= 200 ? subtotal * 0.1 : 0;

  const total = subtotal + shipping - discount;

  return (
    <>
      <section className="bg-[#F8FAFC] py-10 min-h-screen">
        <div className="container mx-auto px-4">

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

            {/* المنتجات */}
            <div className="xl:col-span-2">

              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">

                <div className="flex items-center justify-between mb-8">

                  <h2 className="text-2xl font-bold text-[#071426]">
                    Shopping Cart
                  </h2>

                  <span className="text-gray-500">
                    {cartproved.length} Items
                  </span>

                </div>

                {cartproved.length === 0 ? (
                  <div className="py-24 text-center">

                    <img
                      src="/empty-cart.svg"
                      alt=""
                      className="w-52 mx-auto mb-6"
                    />

                    <h3 className="text-2xl font-bold text-[#071426]">
                      Your cart is empty
                    </h3>

                    <p className="text-gray-500 mt-3">
                      Looks like you haven't added anything yet.
                    </p>

                  </div>
                ) : (
                  <div className="space-y-6">

                    {cartproved.map((item) => (
                      <CartItem
                        key={item.id}
                        item={item}
                        increase={ransertQuality}
                        decrease={ransertQualityMinus}
                        remove={deletClick}
                      />
                    ))}

                  </div>
                )}
              </div>

            </div>

            {/* Order Summary */}
            <div>

              <OrderSummary
                subtotal={subtotal}
                shipping={shipping}
                discount={discount}
                total={total}
              />

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default PageCart;