import openAI from "../assets/openAI-logo.png";

function Additional() {
  return (
    <div>
      <div className="flex flex-col md:flex-row items-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20 gap-8 lg:gap-14">
        {/* Gambar */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-start">
          <img
            src={openAI}
            alt="Healthcare"
            className="w-full h-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl"
          />
        </div>

        {/* Teks */}
        <div className="w-full md:w-1/2">
          <h1 className="font-bold text-[#F9F9F9] text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug text-center md:text-left">
            An intelligent platform that will{" "}
            <span className="bg-gradient-to-r from-[#33A3E5] to-[#0E2F96] bg-clip-text text-transparent">
              revolutionize
            </span>{" "}
            your journey in healthcare
          </h1>

          <p className="text-[#F9F9F9] text-sm sm:text-base md:text-lg font-light mt-5 text-center md:text-left">
            Each tool is designed to optimize your learning, enhance your
            practice, and boost your career in the healthcare field.
          </p>

          <div className="flex justify-center md:justify-start">
            <button className="mt-5 px-5 sm:px-6 py-2.5 rounded-full text-sm sm:text-base font-bold border border-white text-white hover:bg-white/10 transition">
              Learn more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Additional;
