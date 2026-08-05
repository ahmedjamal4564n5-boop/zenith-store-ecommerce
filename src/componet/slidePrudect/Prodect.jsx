import React, { useContext } from "react";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { FaCartPlus, FaShare } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { Link, useNavigate } from "react-router";
import { CartContext } from "../context/CartContext";
import { BsCheck } from "react-icons/bs";
import toast from "react-hot-toast";

function Prodect({ item, type = "default" }) {
  const navigate = useNavigate();
  const { cartproved, addCrat, addHeart, heartproved, removeClick } =
    useContext(CartContext);
  const isCart = cartproved.some((i) => i.id === item.id);
  const isHeart = heartproved.some((i) => i.id === item.id);
  const handlAddCart = () => {
    addCrat(item);

    toast.success(
      <div className="successCart">
        <img src={item.images[0]} alt=""></img>
        <div className="head">
          <strong>{item.title}</strong>
          added to Cart
          <div className="btn" onClick={() => navigate("/cart")}>
            View Cart
          </div>
        </div>
      </div>,
      { duration: 2500 },
    );
  };

  const handlAddHeart = () => {
    addHeart(item);
    if (isHeart) {
      removeClick(item.id);
      toast.error(<div>{item.title} Remova from Heart</div>);
    } else {
      toast.success(
        <div className="successCart">
          <div className="head">
            <strong>{item.title}</strong>
            added to Heart
          </div>
        </div>,
        { duration: 2500 },
      );
    }
  };
  const isDeal = type === "deal";
const discount = item.discountPercentage || 0;

const oldPrice = Number(
  (
    item.price /
    (1 - discount / 100)
  ).toFixed(2)
);

const savedPrice = (
  oldPrice - item.price
).toFixed(2);  return (
    <>
      <div
        className={`group relative rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl duration-300 p-4 ${isCart ? "ring-2 ring-[#F6B63E]" : ""}`}
      >
        <Link to={`/products/${item.id}`}>
          <div className="relative h-[150px] sm:h-[180px] flex items-center justify-center overflow-hidden">
            {isDeal && (
              <div className="absolute top-4 left-4 z-20">
                <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  -{Math.round(item.discountPercentage)}%
                </span>
              </div>
            )}
            <img
              src={item.images?.[0] || item.thumbnail}
              alt={item.title}
              className="w-full h-full object-contain group-hover:scale-110 duration-500"
            />

            {isCart && (
              <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                <BsCheck />
                Cart
              </div>
            )}
          </div>

          <h4 className="mt-4 text-sm font-semibold text-[#071426] line-clamp-2 h-10">
            {item.title}
          </h4>

          <div className="flex mt-3 text-yellow-400 text-sm">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStarHalfAlt />
          </div>

          <div className="mt-4 flex items-center gap-2">

  <span className="text-2xl font-bold text-[#1E63F3]">
    ${item.price.toFixed(2)}
  </span>

  {isDeal && (
    <del className="text-gray-400 text-sm">
      ${oldPrice}
    </del>
  )}

</div>

{isDeal && (
  <p className="mt-2 text-sm font-semibold text-green-600">
    Save ${savedPrice}
  </p>
)}

{isDeal && (
  <div className="mt-4">

    <div className="mb-2 flex justify-between text-xs">

      <span className="text-gray-500">
        Available
      </span>

      <span className="font-semibold text-[#071426]">
        {item.stock} Left
      </span>

    </div>

    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">

      <div
        className="h-full rounded-full bg-[#F6B63E]"
        style={{
          width: `${Math.min(item.stock, 100)}%`,
        }}
      />

    </div>

  </div>
)}
        </Link>
          
        <div className="flex items-center justify-between mt-5">
          <button
            onClick={handlAddCart}
            className="flex-1 bg-[#F6B63E] text-[#071426] py-2 rounded-lg flex justify-center items-center hover:bg-yellow-400 duration-300"
          >
            <FaCartPlus />
          </button>

          <button
            onClick={handlAddHeart}
            className={`mx-2 w-10 h-10 rounded-lg border flex items-center justify-center duration-300 ${
              isHeart ? "bg-red-500 text-white" : "text-gray-500"
            }`}
          >
            <FaRegHeart />
          </button>

          <button className="w-10 h-10 rounded-lg border flex items-center justify-center text-gray-500">
            <FaShare />
          </button>
        </div>
      </div>
    </>
  );
}

export default Prodect;
