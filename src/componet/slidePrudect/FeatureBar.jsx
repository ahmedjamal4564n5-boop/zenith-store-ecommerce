import {
  HiOutlineTruck,
  HiOutlineShieldCheck,
  HiOutlineArrowPath,
} from "react-icons/hi2";
import { BiSupport } from "react-icons/bi";

const features = [
  {
    icon: <HiOutlineTruck />,
    title: "Free Shipping",
    desc: "On orders over $50",
  },
  {
    icon: <HiOutlineShieldCheck />,
    title: "Secure Payment",
    desc: "100% secure payment",
  },
  {
    icon: <HiOutlineArrowPath />,
    title: "Easy Returns",
    desc: "30-day return policy",
  },
  {
    icon: <BiSupport />,
    title: "24/7 Support",
    desc: "Dedicated support",
  },
];

function FeatureBar() {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="mx-auto max-w-[1450px] px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 px-5 py-6 border-r last:border-r-0 border-gray-100 hover:bg-[#F8FAFC] duration-300"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#1E63F3] text-3xl">
                {item.icon}
              </div>

              <div>
                <h3 className="font-semibold text-[#071426]">{item.title}</h3>

                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureBar;
