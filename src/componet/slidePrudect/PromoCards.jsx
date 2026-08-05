import { useEffect, useState } from "react";
import { Link } from "react-router";

function PromoCards() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=3")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  const cards = [
    {
      tag: "FLASH SALE",
      title: "Special Offers This Week!",
      desc: "Save up to 30% on selected items",
      link: "Shop Now",
    },
    {
      tag: "DEAL OF THE DAY",
      title: "Don't Miss Out!",
      desc: "Amazing deals, updated daily",
      link: "Shop Now",
    },
    {
      tag: "NEW COLLECTION",
      title: "New Arrivals Just For You",
      desc: "Discover the latest trends",
      link: "Shop Now",
    },
  ];

  return (
    <section className="w-full py-8">
      <div className="max-w-[1450px] mx-auto px-4 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {cards.map((card, index) => (
            <div
              key={index}
              className="
              relative overflow-hidden
              rounded-2xl
              bg-[#F6F8FC]
              min-h-[190px]
              p-6
              flex
              items-center
              justify-between
              "
            >

              <div className="z-10 max-w-[55%]">

                <span
                  className="
                  text-[11px]
                  font-bold
                  px-3 py-1
                  rounded-full
                  bg-[#F6B63E]
                  text-[#071426]
                  "
                >
                  {card.tag}
                </span>


                <h3
                  className="
                  mt-4
                  text-xl
                  font-bold
                  text-[#071426]
                  "
                >
                  {card.title}
                </h3>


                <p
                  className="
                  mt-2
                  text-sm
                  text-gray-600
                  "
                >
                  {card.desc}
                </p>


                <Link
                  to="/shop"
                  className="
                  inline-block
                  mt-4
                  text-sm
                  font-semibold
                  text-[#071426]
                  hover:text-[#F6B63E]
                  "
                >
                  {card.link} →
                </Link>

              </div>


              {products[index] && (
                <img
                  src={products[index].images[0]}
                  alt={products[index].title}
                  className="
                  absolute
                  right-2
                  bottom-0
                  w-[150px]
                  h-[150px]
                  object-contain
                  "
                />
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default PromoCards;