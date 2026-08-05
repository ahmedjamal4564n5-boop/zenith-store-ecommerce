import { useEffect, useState } from "react";
import { Link } from "react-router";

function TopCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(
          "https://dummyjson.com/products/categories"
        );

        const data = await res.json();

        const categoriesWithImages = await Promise.all(
          data.slice(0, 8).map(async (category) => {
            const productRes = await fetch(
              `https://dummyjson.com/products/category/${category.slug}?limit=1`
            );

            const productData = await productRes.json();

            return {
              ...category,
              image: productData.products[0]?.thumbnail,
              total: productData.total,
            };
          })
        );

        setCategories(categoriesWithImages);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);
    if (loading) {
    return (
      <section className="py-16 bg-[#F6F8FC]">
        <div className="contaner">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[#071426]">
              Loading Categories...
            </h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-[#F6F8FC]">

      <div className="contaner">

        <div className="flex items-center justify-between mb-10">

          <div>

            <span className="text-[#1E63F3] font-semibold uppercase tracking-wider">
              Shop By Category
            </span>

            <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-[#071426]">
              Browse Top Categories
            </h2>

          </div>

          <Link
            to="/categories"
            className="hidden md:flex items-center gap-2 text-[#1E63F3] font-semibold hover:text-[#F6B63E] duration-300"
          >
            View All →
          </Link>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {categories.map((item) => (

            <Link
              key={item.slug}
              to={`/category/${item.slug}`}
              className="group bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl duration-300 hover:-translate-y-2 border border-gray-100"
            >

              <div className="h-[180px] bg-[#F8FAFD] flex items-center justify-center overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[140px] h-[140px] object-contain group-hover:scale-110 duration-500"
                />

              </div>

              <div className="p-5">

                <h3 className="text-lg font-bold text-[#071426] group-hover:text-[#1E63F3] duration-300">

                  {item.name}

                </h3>

                <div className="mt-2 flex items-center justify-between">

                  <span className="text-sm text-gray-500">
                    {item.total} Products
                  </span>

                  <span className="w-9 h-9 rounded-full bg-[#F6F8FC] flex items-center justify-center group-hover:bg-[#1E63F3] group-hover:text-white duration-300">
                    →
                  </span>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}

export default TopCategories;