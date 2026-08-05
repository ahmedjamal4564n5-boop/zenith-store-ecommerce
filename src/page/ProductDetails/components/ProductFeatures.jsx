import {
  FaTruck,
  FaUndoAlt,
  FaShieldAlt,
  FaAward,
} from "react-icons/fa";

function ProductFeatures() {
  const features = [
    {
      id: 1,
      icon: <FaTruck />,
      title: "Free Shipping",
      desc: "Free shipping on orders over $100",
    },
    {
      id: 2,
      icon: <FaUndoAlt />,
      title: "Easy Returns",
      desc: "30 days return guarantee",
    },
    {
      id: 3,
      icon: <FaShieldAlt />,
      title: "Secure Payment",
      desc: "100% protected payment",
    },
    {
      id: 4,
      icon: <FaAward />,
      title: "Original Product",
      desc: "Guaranteed authentic items",
    },
  ];

  return (
    <section className="mt-20">

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

        {features.map((item) => (

          <div
            key={item.id}
            className="bg-white rounded-3xl px-7 py-3 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 duration-300"
          >

            <div className="w-8 h-8 rounded-2xl bg-[#1E63F3]/10 text-[#1E63F3] flex items-center justify-center text-xl">

              {item.icon}

            </div>

            <h3 className="mt-2 text-lg font-bold text-[#071426]">

              {item.title}

            </h3>

            <p className="mt-2 text-gray-500 leading-7">

              {item.desc}

            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default ProductFeatures;