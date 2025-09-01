import { useState } from "react";

function Plans() {
  const [active, setActive] = useState("month");

  const plans = [
    {
      name: "Free Plan",
      price: "$0.00",
      period: "/month",
      features: [
        "Basic access to platform tools.",
        "Access to introductory educational content",
        "Participation in up to 3 events and 3 webinars",
        "Customer Support",
        "5,000 Tokens",
      ],
    },
    {
      name: "Premium Plan",
      price: "$29.90",
      period: "/month",
      features: [
        "Unlimited access to all tools",
        "Access to introductory educational content",
        "Unlimited participation in events and webinars",
        "Customer Support",
        "50,000 Tokens",
      ],
    },
    {
      name: "Premium Pro",
      price: "$89.90",
      period: "/month",
      features: [
        "Unlimited access to all tools",
        "Access to introductory educational content",
        "Unlimited participation in events and webinars",
        "Customer Support",
        "500,000 Tokens",
      ],
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 sm:px-6 lg:px-8 gap-8">
      <div className="max-w-3xl text-center">
        <h2 className="font-bold text-[#F9F9F9] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          Plans and Subscriptions
        </h2>
        <p className="text-base sm:text-lg md:text-xl font-light text-white mt-4 max-w-2xl mx-auto">
          Get our plan to take advantage of the features of our platform and
          cancel at any time!
        </p>

        {/* Toggle button container */}
        <div className="flex justify-center mt-6">
          <div className="flex items-center rounded-full p-1 border border-[#2B7DBA] w-fit">
            <button
              onClick={() => setActive("month")}
              className={`px-6 py-2 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
                active === "month"
                  ? "bg-gradient-to-r from-[#2B7DBA] to-[#1C3769] text-white"
                  : "text-gray-400"
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setActive("year")}
              className={`px-6 py-2 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
                active === "year"
                  ? "bg-gradient-to-r from-[#2B7DBA] to-[#1C3769] text-white"
                  : "text-gray-400"
              }`}
            >
              Year
            </button>
          </div>
        </div>
      </div>

      {/* Card container */}
      <div className="w-full flex flex-col items-center py-16 px-2 sm:px-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-[1200px]">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="relative bg-gradient-to-b from-[#0A0F1C] to-[#0D1324] border border-[#2B7DBA] rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between items-center"
            >
              {/* Icon */}
              <div className="absolute -top-8 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#2B7DBA] to-[#1C3769]">
                <span className="text-2xl">💠</span>
              </div>

              {/* Name */}
              <h3 className="mt-10 text-xl sm:text-2xl font-semibold text-center">
                {plan.name}
              </h3>
              <div className="w-full border-t border-[#2B7DBA] my-4"></div>

              {/* Features */}
              <ul className="space-y-3 text-left w-full">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-5 h-5 flex items-center justify-center rounded-full bg-gradient-to-r from-[#2B7DBA] to-[#1C3769] text-xs">
                      ✔
                    </span>
                    <span className="text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Price + Button */}
              <div className="w-full border-t border-[#2B7DBA] mt-10"></div>
              <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mt-4 w-full">
                <div className="text-2xl sm:text-3xl md:text-3xl font-bold flex items-end gap-1">
                  {plan.price}
                  <span className="text-sm sm:text-base font-medium">
                    {plan.period}
                  </span>
                </div>
                <div className="w-full lg:w-auto">
                  <button className="mt-4 lg:mt-0 w-full lg:w-auto px-6 py-2 rounded-full bg-[#38B6FF] text-black font-semibold hover:opacity-90 transition">
                    Purchase
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Plans;
