import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Star } from "lucide-react";
import user1 from "../assets/user1.png";
import user2 from "../assets/user2.png";
import user3 from "../assets/user3.png";
import user4 from "../assets/user4.png";

const testimonials = [
  {
    name: "Evelin Matos",
    role: "Doctor",
    feedback:
      "Since I discovered AISAÚDE, my journey as a student has taken a huge leap! The available tools, such as the clinical case generator and diagnostic assistance, have been crucial for expanding my knowledge and skills.",
    img: user1,
    stars: 5,
  },
  {
    name: "Thiago Cloves",
    role: "Orthopedic Doctor",
    feedback:
      "It revolutionized my work as a healthcare professional. The case generation and clinical questions are true allies in my daily practice. They help me create more effective treatment plans and improve my clinical reasoning.",
    img: user2,
    stars: 5,
  },
  {
    name: "Artur Oliveira",
    role: "Doctor",
    feedback:
      "It completely changed my approach as a professional. The platform's tools are truly innovative. The clinical case generator and diagnostic assistance are fundamental for my professional growth.",
    img: user3,
    stars: 5,
  },
  {
    name: "Vanessa Lopes",
    role: "Nurse",
    feedback:
      "As a nurse, I always look for tools that can help me improve the quality of my daily work. AISAÚDE has been exactly what I needed, with all the features that support me day by day.",
    img: user4,
    stars: 5,
  },
];

function Feedback() {
  return (
    <section className="py-16">
      <div className="flex flex-col items-center justify-center mb-10 px-4 text-center">
        <h2 className="font-bold text-[#F9F9F9] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          See what our users are saying
        </h2>
        <p className="text-base sm:text-lg md:text-xl font-light text-white mt-4 max-w-2xl">
          Read the testimonials of appreciation from our users
        </p>
      </div>

      <Swiper
        modules={[Pagination]}
        spaceBetween={24} // jarak antar card
        slidesPerView={1}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          480: { slidesPerView: 1, spaceBetween: 24 }, // hp kecil
          640: { slidesPerView: 1, spaceBetween: 24 }, // hp sedang
          768: { slidesPerView: 2, spaceBetween: 24 }, // tablet
          1024: { slidesPerView: 3, spaceBetween: 24 }, // laptop
          1440: { slidesPerView: 3, spaceBetween: 32 }, // layar besar
        }}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14"
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="bg-[#030410] rounded-xl p-6 shadow-[0_0_20px_rgba(56,182,255,0.15)] h-full flex flex-col justify-between">
              <p className="text-white text-sm pb-7 mb-4 border-b border-white/20">
                {item.feedback}
              </p>

              <div className="flex items-center gap-3 mt-auto">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/20"
                />
                <div>
                  <h4 className="text-white font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-400">{item.role}</p>
                  <div className="flex text-yellow-400 mt-1">
                    {Array.from({ length: item.stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Feedback;
