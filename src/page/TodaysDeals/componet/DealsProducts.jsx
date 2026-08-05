import Prodect from "../../../componet/slidePrudect/Prodect";
import SlideProdect from "../../../componet/slidePrudect/Prodect";

function DealsProducts({ products, loading }) {
  if (loading) {
    return (
      <section className="py-14 bg-[#F6F8FC]">
        <div className="contaner">
          <div className="mb-10">
            <span className="text-[#1E63F3] font-semibold uppercase tracking-[3px]">
              Flash Sale
            </span>

            <h2 className="mt-2 text-4xl font-bold text-[#071426]">
              Today's Best Deals
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, index) => (
              <div
                key={index}
                className="h-[360px] rounded-3xl bg-white animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-14 bg-[#F6F8FC]">
      <div className="contaner">
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-[#1E63F3] font-semibold uppercase tracking-[3px]">
              Flash Sale
            </span>

            <h2 className="mt-2 text-4xl font-bold text-[#071426]">
              Today's Best Deals
            </h2>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>

            <span className="font-medium text-gray-600">
              Limited Time Offers
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-7">
          {products.map((item) => (
            <div key={item.id} className="relative">
              
              <Prodect item={item} type="deal" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DealsProducts;
