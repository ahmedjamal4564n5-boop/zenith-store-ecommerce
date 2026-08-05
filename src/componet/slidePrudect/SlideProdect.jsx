import React from "react";
import Prodect from "./Prodect";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

function SlideProdect({ date, title, type = "default" }) {
  return (
    <section className="w-full bg-white py-12">
      <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          {title && (
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-[#071426]">{title}</h2>

              <p className="text-gray-500 mt-2">
                Add bestselling products to your weekly lineup.
              </p>
            </div>
          )}

          <div className="mt-4 h-[2px] w-20 bg-[#F6B63E]"></div>
        </div>

        <Swiper
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: {
              slidesPerView: 2,
              spaceBetween: 12,
            },

            640: {
              slidesPerView: 3,
              spaceBetween: 18,
            },

            1024: {
              slidesPerView: 4,
              spaceBetween: 22,
            },

            1280: {
              slidesPerView: 5,
              spaceBetween: 24,
            },
          }}
          navigation={true}
          modules={[Autoplay, Navigation]}
        >
          {date.map((item) => (
            <SwiperSlide key={item.id}>
              <Prodect item={item} type={type} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default SlideProdect;
