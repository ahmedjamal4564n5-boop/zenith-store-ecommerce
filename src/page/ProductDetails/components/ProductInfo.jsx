import { useContext } from "react";
import {
  FaStar,
  FaStarHalfAlt,
  FaShareAlt,
  FaRegHeart,
} from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { CartContext } from "../../../componet/context/CartContext";

function ProductInfo({ product }) {
  const navigate = useNavigate();

  const {
    cartproved,
    addCrat,
    heartproved,
    addHeart,
    removeClick,
  } = useContext(CartContext);

  const isCart = cartproved.some(
    (item) => item.id === product.id
  );

  const isHeart = heartproved.some(
    (item) => item.id === product.id
  );

  const oldPrice = (
    product.price /
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  const savePrice = (
    oldPrice - product.price
  ).toFixed(2);

  const handleCart = () => {
    addCrat(product);

    toast.success(
      <div className="successCart">
        <img src={product.images[0]} alt="" />

        <div className="head">

          <strong>{product.title}</strong>

          added to Cart

          <div
            className="btn"
            onClick={() => navigate("/cart")}
          >
            View Cart
          </div>

        </div>

      </div>
    );
  };

  const handleHeart = () => {
    if (isHeart) {
      removeClick(product.id);

      toast.error("Removed From Wishlist");
    } else {
      addHeart(product);

      toast.success("Added To Wishlist");
    }
  };

  return (
    <div>


      <span className="inline-block rounded-full bg-blue-100 text-[#1E63F3] px-4 py-1 text-xs font-bold uppercase">
        New Arrival
      </span>


      <h1 className="mt-4 text-5xl font-bold text-[#071426]">
        {product.title}
      </h1>


      <div className="mt-5 flex flex-wrap items-center gap-3">

        <div className="flex text-yellow-400">

          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStarHalfAlt />

        </div>

        <span className="text-gray-500">
          ({product.rating})
        </span>

        <span className="text-gray-300">
          |
        </span>

        <span className="text-gray-500">
          128 Reviews
        </span>

        <span className="text-gray-300">
          |
        </span>

        <span className="text-gray-500">
          Sold 320+
        </span>

      </div>


      <div className="mt-8 flex flex-wrap items-center gap-4">

        <h2 className="text-5xl font-bold text-[#1E63F3]">
          ${product.price}
        </h2>

        <del className="text-2xl text-gray-400">
          ${oldPrice}
        </del>

        <span className="rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white">
          Save ${savePrice}
        </span>

      </div>

      {/* Description */}

      <p className="mt-7 text-gray-600 leading-8">
        {product.description}
      </p>

      {/* Info */}

      <div className="mt-10 grid grid-cols-2 gap-y-5 gap-x-10">

        <p>
          <strong>Availability :</strong>{" "}
          <span className="text-green-600">
            {product.availabilityStatus}
          </span>
        </p>

        <p>
          <strong>Brand :</strong>{" "}
          {product.brand}
        </p>

        <p>
          <strong>Category :</strong>{" "}
          {product.category}
        </p>

        <p>
          <strong>Weight :</strong>{" "}
          {product.weight} g
        </p>

        <p>
          <strong>SKU :</strong>{" "}
          {product.sku}
        </p>

        <p>
          <strong>Warranty :</strong>{" "}
          {product.warrantyInformation}
        </p>

      </div>

      {/* Stock */}

      <div className="mt-10">

        <div className="mb-2 flex justify-between">

          <span className="font-semibold">
            Hurry Up! Only {product.stock} Products left
          </span>

          <span className="text-gray-500">
            {product.stock} Left
          </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-gray-200">

          <div
            className="h-full rounded-full bg-[#F6B63E]"
            style={{
              width: `${Math.min(
                product.stock,
                100
              )}%`,
            }}
          />

        </div>

      </div>

      {/* Buttons */}

      <div className="mt-10 flex flex-wrap gap-4">

        <button
          onClick={handleCart}
          className={`flex h-16 flex-1 items-center justify-center gap-3 rounded-2xl text-lg font-bold duration-300 ${
            isCart
              ? "bg-green-500 text-white"
              : "bg-[#F6B63E] hover:bg-yellow-400"
          }`}
        >
          <FaCartShopping />

          {isCart ? "Added To Cart" : "Add To Cart"}
        </button>

        <button
          onClick={handleHeart}
          className={`flex h-16 w-16 items-center justify-center rounded-2xl border text-xl duration-300 ${
            isHeart
              ? "bg-red-500 text-white"
              : "hover:bg-red-500 hover:text-white"
          }`}
        >
          <FaRegHeart />
        </button>

        <button
          className="flex h-16 w-16 items-center justify-center rounded-2xl border text-xl hover:bg-[#1E63F3] hover:text-white duration-300"
        >
          <FaShareAlt />
        </button>

      </div>

    </div>
  );
}

export default ProductInfo;