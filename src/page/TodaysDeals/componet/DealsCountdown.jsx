import { useEffect, useState } from "react";

function DealsCountdown() {
  const targetDate = new Date();

  targetDate.setHours(targetDate.getHours() + 24);

  const calculateTime = () => {
    const difference = targetDate - new Date();

    if (difference <= 0) {
      return {
        hours: "00",
        minutes: "00",
        seconds: "00",
      };
    }

    return {
      hours: String(
        Math.floor((difference / (1000 * 60 * 60)) % 24)
      ).padStart(2, "0"),

      minutes: String(
        Math.floor((difference / (1000 * 60)) % 60)
      ).padStart(2, "0"),

      seconds: String(
        Math.floor((difference / 1000) % 60)
      ).padStart(2, "0"),
    };
  };

  const [time, setTime] = useState(calculateTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white py-10 border-b border-gray-100">

      <div className="contaner">

        <div className="rounded-3xl bg-[#071426] px-6 py-8 shadow-xl">

          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div>

              <span className="inline-flex rounded-full bg-[#F6B63E] px-4 py-2 text-sm font-semibold text-[#071426]">
                🔥 Flash Sale Ends In
              </span>

              <h2 className="mt-5 text-3xl font-bold text-white lg:text-5xl">
                Hurry Before It's Gone
              </h2>

              <p className="mt-3 text-gray-300">
                Exclusive deals available for a limited time only.
              </p>

            </div>

            <div className="flex gap-4">

              <div className="w-24 rounded-2xl bg-white p-4 text-center">

                <h3 className="text-4xl font-bold text-[#071426]">
                  {time.hours}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Hours
                </p>

              </div>

              <div className="w-24 rounded-2xl bg-white p-4 text-center">

                <h3 className="text-4xl font-bold text-[#071426]">
                  {time.minutes}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Minutes
                </p>

              </div>

              <div className="w-24 rounded-2xl bg-[#F6B63E] p-4 text-center">

                <h3 className="text-4xl font-bold text-[#071426]">
                  {time.seconds}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#071426]">
                  Seconds
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default DealsCountdown;