import { Link } from "react-router";

function GamingBanner() {
  return (
    <section className="py-5 bg-[#F6F8FC]">
      <div className="mx-auto max-w-[1450px] px-4 lg:px-8">

        <div className="relative overflow-hidden rounded-[32px] bg-[#071426]">

          <div className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#0B1D36] to-[#1E63F3] opacity-90"></div>

          <div className="relative z-10 grid lg:grid-cols-2 items-center gap-10 p-8 md:p-14">

            <div>

              <span className="inline-flex rounded-full bg-[#F6B63E] px-4 py-2 text-sm font-semibold text-[#071426]">
                🎮 Gaming Collection
              </span>

              <h2 className="mt-6 text-4xl lg:text-2xl font-bold text-white leading-tight">
                Up To
                <span className="text-[#F6B63E]"> 50% OFF </span>
                Gaming Accessories
              </h2>

              <p className="mt-5 text-gray-300 text-lg">
                Discover premium gaming gear with exclusive discounts.
                Keyboard, Mouse, Headset, Monitor and more.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  to="/"
                  className="rounded-xl bg-[#F6B63E] px-7 py-4 font-semibold text-[#071426] hover:scale-105 duration-300"
                >
                  Shop Now
                </Link>

                <Link
                  to="/"
                  className="rounded-xl border border-white/20 px-7 py-4 text-white hover:bg-white/10 duration-300"
                >
                  View Collection
                </Link>

              </div>

            </div>

            <div className="flex justify-center">

              <img
                src="https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp"
                alt="Gaming"
                className="w-[250px] object-contain hover:scale-105 duration-500"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default GamingBanner;