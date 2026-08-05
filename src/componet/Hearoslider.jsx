import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import img1 from "../../img/banner_Hero1.png";
import img2 from "../../img/banner_Hero2.jpg";
import img3 from "../../img/banner_Hero3.png";

function Hearoslider() {
  const slides = [
    {
      id: 1,
      image: img1,
    },
    {
      id: 2,
      image: img2,
    },
    {
      id: 3,
      image: img3,
    },
  ];

  return (
    <section className="lg:w-[1450px] bg-[#F6F8FC] lg:mx-auto lg:mt-2.5 ">
      <Swiper
        loop
        navigation
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination]}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-[270px] lg:rounded-2xl sm:h-[360px] md:h-[460px] lg:h-[520px] overflow-hidden">

              <img
                src={slide.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#071426]/20 to-transparent" />

              <div className="absolute inset-0 flex items-center">
                <div className="w-full max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">

                  <div className="max-w-[560px]">

                    <span className="text-[#F6B63E] uppercase tracking-[3px] text-xs sm:text-sm font-semibold">
                      NEW ARRIVAL
                    </span>

                    <h1 className="mt-4 text-white font-bold leading-tight text-[24px] sm:text-[48px] lg:text-5xl">
                      Premium Sound.
                      <br />
                      Smart Choice.
                    </h1>

                    <p className="mt-5 w-54 text-white/80 text-sm sm:text-lg leading-7 max-w-md">
                      Experience powerful sound with style & performance.
                    </p>

                    <Link
                      to="/"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F6B63E] px-5 py-3 lg:px-9 lg:py-4 font-semibold text-[#071426] hover:bg-[#e8aa22] duration-300"
                    >
                      Shop Now →
                    </Link>

                    <div className="hidden md:flex items-center gap-10 mt-12 text-white">

                      <div>
                        <h4 className="font-semibold">
                          High Quality
                        </h4>
                        <p className="text-white/70 text-sm">
                          Sound
                        </p>
                      </div>

                      <div className="w-px h-10 bg-white/20" />

                      <div>
                        <h4 className="font-semibold">
                          Long Battery
                        </h4>
                        <p className="text-white/70 text-sm">
                          Life
                        </p>
                      </div>

                      <div className="w-px h-10 bg-white/20" />

                      <div>
                        <h4 className="font-semibold">
                          Bluetooth
                        </h4>
                        <p className="text-white/70 text-sm">
                          5.3
                        </p>
                      </div>

                    </div>

                  </div>
                </div>
              </div>

              <div className="absolute top-5 right-5 lg:top-10 lg:right-10 rounded-2xl bg-[#B58A22] px-2 py-2 lg:px-2 lg:py-2 lg:text-center text-white shadow-2xl block hidden lg:flex ">

                <p className="text-[10px] lg:text-xs uppercase">
                  UP TO
                </p>

                <h2 className="text-xl lg:text-2xl font-bold leading-none">
                  40%
                </h2>

                <p className="text-sm lg:text-lg font-semibold uppercase">
                  OFF
                </p>

                <span className="text-[10px] lg:text-xs opacity-90">
                  Limited Time Offer
                </span>

              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Hearoslider;