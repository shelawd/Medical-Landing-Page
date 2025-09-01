import imgHome from "../assets/element-3.png";

function Home() {
  return (
    <section className="w-full">
      <div className="flex flex-col md:flex-row items-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20 gap-8 lg:gap-14">
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-white">
            Unlock your potential with{" "}
            <span className="text-[#33A3E5]">specialized resources!</span>
          </h1>
          <p className="text-base sm:text-lg font-light text-white mt-4">
            Explore smart tools for your studies, practice, and professional
            growth. Discover your future in the healthcare field, now within
            your reach at AISAÚDE.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="px-5 sm:px-6 py-2.5 rounded-full text-sm sm:text-base font-bold bg-[#38B6FF] text-black hover:bg-blue-400 transition">
              Login
            </button>
            <button className="px-5 sm:px-6 py-2.5 rounded-full text-sm sm:text-base font-bold border border-white text-white hover:bg-white/10 transition">
              Sign Up
            </button>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <img src={imgHome} alt="Image Home" className="w-3/4 sm:w-2/3 md:w-full max-w-[520px] h-auto object-contain" />
        </div>
      </div>
    </section>
  );
}

export default Home;
