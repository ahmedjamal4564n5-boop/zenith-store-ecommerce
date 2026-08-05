import { useEffect, useMemo, useState } from "react";
import Prodect from "../componet/slidePrudect/Prodect";

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 12;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          "https://dummyjson.com/products?limit=100"
        );

        const data = await res.json();

        setProducts(data.products);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (search) {
      data = data.filter((item) =>
        item.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    switch (sort) {
      case "low":
        data.sort((a, b) => a.price - b.price);
        break;

      case "high":
        data.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        data.sort((a, b) => b.rating - a.rating);
        break;

      case "discount":
        data.sort(
          (a, b) =>
            b.discountPercentage -
            a.discountPercentage
        );
        break;

      default:
        break;
    }

    return data;
  }, [products, search, sort]);

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );
    return (
    <>

      <section className="bg-[#071426] pt-16 pb-16 block hidden md:block">

        <div className=" ">

          <div className="text-center">

            <span className="uppercase tracking-[4px] text-[#F6B63E] font-semibold">
              Our Collection
            </span>

            <h1 className="text-4xl lg:text-6xl font-bold text-white mt-4">
              Shop Products
            </h1>

            <p className="text-gray-300 mt-4">
              Discover our latest products with the best prices.
            </p>

          </div>

        </div>

      </section>

      <section className="py-14 bg-[#F6F8FC]">

        <div className="mx-auto max-w-[1450px] px-4 lg:px-8">

          <div className="bg-white rounded-[24px] shadow-sm p-6 mb-8">

            <div className="flex flex-col lg:flex-row gap-5 lg:items-center lg:justify-between">

              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full lg:max-w-md h-14 rounded-xl border border-gray-200 px-5 outline-none focus:border-[#1E63F3]"
              />

              <div className="flex flex-wrap items-center gap-4">

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="h-14 rounded-xl border border-gray-200 px-5 outline-none"
                >
                  <option value="default">
                    Default
                  </option>

                  <option value="low">
                    Price: Low to High
                  </option>

                  <option value="high">
                    Price: High to Low
                  </option>

                  <option value="rating">
                    Highest Rating
                  </option>

                  <option value="discount">
                    Biggest Discount
                  </option>

                </select>

                <span className="text-gray-500">
                  {filteredProducts.length} Products
                </span>

              </div>

            </div>

          </div>

          {loading ? (

            <div className="text-center py-20">

              <h2 className="text-2xl font-bold text-[#071426]">
                Loading Products...
              </h2>

            </div>

          ) : (

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">

  {currentProducts.length > 0 ? (

    currentProducts.map((item) => (
      <Prodect
        key={item.id}
        item={item}
      />
    ))

  ) : (

    <div className="col-span-full py-20 text-center">

      <h2 className="text-3xl font-bold text-[#071426]">
        No Products Found
      </h2>

      <p className="mt-3 text-gray-500">
        Try searching with another keyword.
      </p>

    </div>

  )}

</div>

          )}

          {!loading && totalPages > 1 && (

            <div className="flex justify-center items-center gap-3 mt-12 flex-wrap">

              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((prev) => prev - 1)
                }
                className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-[#1E63F3] hover:text-white disabled:opacity-50 duration-300"
              >
                Prev
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setCurrentPage(index + 1)
                    }
                    className={`w-11 h-11 rounded-xl duration-300 ${
                      currentPage === index + 1
                        ? "bg-[#1E63F3] text-white"
                        : "bg-white border border-gray-300 hover:bg-[#1E63F3] hover:text-white"
                    }`}
                  >
                    {index + 1}
                  </button>
                )
              )}

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => prev + 1)
                }
                className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-[#1E63F3] hover:text-white disabled:opacity-50 duration-300"
              >
                Next
              </button>

            </div>

          )}

        </div>
      </section>

    </>
  );
}

export default Shop;