import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { LuSearch } from "react-icons/lu";

function ProductGallery({ product }) {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6">

      {/* Image */}

      <div className="relative overflow-hidden rounded-2xl bg-white">

        {/* Discount */}

        <span className="absolute left-5 top-5 z-20 rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white">
          -{Math.round(product.discountPercentage)}%
        </span>

        {/* Zoom */}

        <button
          className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md hover:bg-[#1E63F3] hover:text-white duration-300"
        >
          <LuSearch size={20} />
        </button>

        {/* Main Image */}

        <img
          src={product.images[currentImage]}
          alt={product.title}
          className="mx-auto h-[500px] object-contain duration-300"
        />

      </div>

      {/* Thumbnails */}

      <div className="mt-8 flex items-center justify-center gap-4">

        {/* Prev */}

        <button
          onClick={prevImage}
          className="flex h-12 w-12 items-center justify-center rounded-full border hover:bg-[#1E63F3] hover:text-white duration-300"
        >
          <FaChevronLeft />
        </button>

        {product.images.map((img, index) => (
          <div
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`cursor-pointer overflow-hidden rounded-xl border-2 p-2 duration-300 ${
              currentImage === index
                ? "border-[#F6B63E]"
                : "border-gray-200"
            }`}
          >
            <img
              src={img}
              alt=""
              className="h-20 w-20 object-contain"
            />
          </div>
        ))}

        {/* Next */}

        <button
          onClick={nextImage}
          className="flex h-12 w-12 items-center justify-center rounded-full border hover:bg-[#1E63F3] hover:text-white duration-300"
        >
          <FaChevronRight />
        </button>

      </div>

    </div>
  );
}

export default ProductGallery;