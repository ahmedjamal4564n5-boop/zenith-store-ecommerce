import { FaArrowRight } from "react-icons/fa";
import SlideProdect from "../../../componet/slidePrudect/SlideProdect";

function RelatedProducts({ products }) {
  return (
    <section className="mt-24">

      {/* Header */}

      <div className="mb-10 flex items-center justify-between">

        <div>

          <span className="text-sm font-semibold uppercase tracking-[4px] text-[#1E63F3]">
            Recommended
          </span>

          <h2 className="mt-2 text-4xl font-bold text-[#071426]">
            You May Also Like
          </h2>

          <p className="mt-2 text-gray-500">
            Similar products you may love.
          </p>

        </div>

        <button className="hidden md:flex items-center gap-3 rounded-full border border-gray-200 bg-white px-6 py-3 font-semibold hover:bg-[#1E63F3] hover:text-white duration-300">

          View All

          <FaArrowRight />

        </button>

      </div>

      {/* Slider */}

      <SlideProdect
        date={products}
        title=""
      />

    </section>
  );
}

export default RelatedProducts;