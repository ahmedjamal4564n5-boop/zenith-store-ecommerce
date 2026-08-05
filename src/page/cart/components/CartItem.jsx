import { FaMinus, FaPlus, FaTrash } from "react-icons/fa6";

function CartItem({
  item,
  increase,
  decrease,
  remove,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-lg duration-300">

      <div className="flex flex-col md:flex-row gap-5">


        <div className="w-full md:w-40 h-40 rounded-xl bg-[#F8FAFC] flex items-center justify-center">

          <img
            src={item.images[0]}
            alt={item.title}
            className="w-32 h-32 object-contain"
          />

        </div>


        <div className="flex-1 flex flex-col justify-between">

          <div>

            <span className="inline-block bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
              IN STOCK
            </span>

            <h2 className="mt-3 text-2xl font-bold text-[#071426]">
              {item.title}
            </h2>

            <div className="flex items-center gap-1 mt-3 text-yellow-400">

              ★★★★★

              <span className="text-gray-500 text-sm ml-2">
                ({item.rating})
              </span>

            </div>

            <p className="text-gray-500 mt-3 line-clamp-2">
              {item.description}
            </p>

          </div>


          <div className="mt-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">


            <div className="flex items-center border rounded-xl overflow-hidden w-fit">

              <button
                onClick={() => decrease(item.id)}
                className="w-12 h-12 flex items-center justify-center hover:bg-gray-100"
              >
                <FaMinus />
              </button>

              <span className="w-14 text-center font-bold">
                {item.quality}
              </span>

              <button
                onClick={() => increase(item.id)}
                className="w-12 h-12 flex items-center justify-center hover:bg-gray-100"
              >
                <FaPlus />
              </button>

            </div>


            <div className="flex items-center gap-6">

              <div>

                <p className="text-gray-400 text-sm">
                  Price
                </p>

                <h2 className="text-2xl font-bold text-[#1E63F3]">
                  $
                  {(item.price * item.quality).toFixed(2)}
                </h2>

              </div>

              <button
                onClick={() => remove(item.id)}
                className="w-12 h-12 rounded-xl border border-red-200 text-red-500 hover:bg-red-500 hover:text-white duration-300 flex items-center justify-center"
              >
                <FaTrash />
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CartItem;