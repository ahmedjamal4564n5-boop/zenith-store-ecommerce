import { useEffect, useState } from "react";
import SlideProdect from "../slidePrudect/SlideProdect";

function FlashSale() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);
  const [timeLeft, setTimeLeft] = useState({
  hours: 12,
  minutes: 30,
  seconds: 0,
});

useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft((prev) => {
      let { hours, minutes, seconds } = prev;

      if (seconds > 0) {
        seconds--;
      } else {
        if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else {
          if (hours > 0) {
            hours--;
            minutes = 59;
            seconds = 59;
          } else {
            clearInterval(timer);
          }
        }
      }

      return { hours, minutes, seconds };
    });
  }, 1000);

  return () => clearInterval(timer);
}, []);
  return (
    <section className="py-16 bg-[#F6F8FC]">
      <div className="contaner">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">

          <div>

            <span className="text-[#1E63F3] font-semibold uppercase text-sm tracking-widest">
              Limited Offer
            </span>

            <h2 className="text-4xl font-bold text-[#071426] mt-2">
              Flash Sale
            </h2>

            <p className="text-gray-500 mt-2">
              Hurry up! These deals won't last long.
            </p>

          </div>

          <div className="flex items-center gap-3">

            <div className="flex gap-3">
  {[
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ].map((item) => (
    <div
      key={item.label}
      className="w-20 h-20 rounded-2xl bg-[#071426] text-white flex flex-col items-center justify-center"
    >
      <h3 className="text-2xl font-bold">
        {String(item.value).padStart(2, "0")}
      </h3>
      <span className="text-xs text-gray-300">
        {item.label}
      </span>
    </div>
  ))}
</div>

          </div>

        </div>

        <SlideProdect
          title=""
          date={products}
          type="deal"
        />

      </div>
    </section>
  );
}

export default FlashSale;