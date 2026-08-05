import { useEffect, useState } from "react";
import { Link } from "react-router";

function NewArrivals() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=5&skip=20")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  if (!products.length) return null;

  return (
    <section className="py-16 bg-[#F6F8FC]">

      <div className="contaner">

        <div className="flex items-center justify-between mb-10">

          <div>
            <span className="text-[#1E63F3] uppercase font-semibold">
              New Collection
            </span>

            <h2 className="text-4xl font-bold text-[#071426] mt-2">
              New Arrivals
            </h2>
          </div>

          <Link
            to="/shop"
            className="text-[#1E63F3] font-semibold hover:text-[#F6B63E]"
          >
            View All →
          </Link>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <Link
            to={`/products/${products[0].id}`}
            className="group lg:row-span-2 bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl duration-300"
          >
            <div className="h-[520px] bg-[#F8FAFD] flex items-center justify-center">

              <img
                src={products[0].thumbnail}
                alt=""
                className="w-72 group-hover:scale-110 duration-500"
              />

            </div>

            <div className="p-6">

              <span className="text-[#1E63F3] text-sm">
                NEW ARRIVAL
              </span>

              <h3 className="text-2xl font-bold mt-2">
                {products[0].title}
              </h3>

              <p className="text-gray-500 mt-3 line-clamp-2">
                {products[0].description}
              </p>

            </div>

          </Link>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">

            {products.slice(1).map((item) => (

              <Link
                key={item.id}
                to={`/products/${item.id}`}
                className="group bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl duration-300 flex"
              >

                <div className="w-40 bg-[#F8FAFD] flex items-center justify-center">

                  <img
                    src={item.thumbnail}
                    alt=""
                    className="w-28 group-hover:scale-110 duration-500"
                  />

                </div>

                <div className="flex-1 p-5">

                  <span className="text-xs text-[#1E63F3]">
                    NEW
                  </span>

                  <h4 className="font-bold text-lg mt-2">
                    {item.title}
                  </h4>

                  <div className="mt-3 text-[#F6B63E] font-bold">
                    ${item.price}
                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default NewArrivals;