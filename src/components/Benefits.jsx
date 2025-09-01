import Benefits1 from "../assets/img-1.png";
import Benefits2 from "../assets/img-2.png";
import Benefits3 from "../assets/img-3.png";
import { ArrowRight } from "lucide-react";

function Benefits() {
  const cards = [
    {
      img: Benefits3,
      title: "Efficiency",
      desc: "Enjoy unprecedented efficiency in your daily practice with our intuitive and intelligent platform.",
    },
    {
      img: Benefits2,
      title: "Practicality",
      desc: "Access anywhere, anytime, with the versatility of mobile devices.",
    },
    {
      img: Benefits1,
      title: "Speed",
      desc: "Instant responses with AI algorithms that process data in real time.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-[#030410] rounded-xl shadow-[0_0_30px_rgba(56,182,255,0.25)] p-6 flex flex-col justify-between items-center text-center hover:scale-105 transition-transform duration-300"
          >
            <img src={card.img} alt={card.title} className="w-24 h-24 mb-4" />
            <h5 className="text-xl font-semibold mb-2 text-white">{card.title}</h5>
            <p className=" text-white">{card.desc}</p>
            <button className="mt-4 flex items-center justify-center text-[#38B6FF] font-semibold">
              Start <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Benefits;
