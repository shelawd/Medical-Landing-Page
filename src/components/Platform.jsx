import imgBlur from "../assets/app-home-blur.png";
import imgNoBlur from "../assets/app-home.png";

function Platform() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 gap-8">
      <div className="max-w-3xl text-center">
        <h1 className="font-bold text-[#F9F9F9] text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug">
          Where{" "}
          <span className="bg-gradient-to-r from-[#33A3E5] to-[#0E2F96] bg-clip-text text-transparent">
            Artificial Intelligence
          </span>{" "}
          awakens potential in healthcare!
        </h1>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
          <button className="px-6 py-3 rounded-full text-sm sm:text-base font-bold bg-[#38B6FF] text-black hover:bg-blue-400 transition">
            Access
          </button>
          <div className="hidden sm:block w-px h-6 bg-[#38B6FF]"></div>
          {/* <div className="block sm:hidden w-16 h-px bg-[#38B6FF]"></div> */}
          <p className="text-[#38B6FF] text-sm sm:text-base">
            Get access to various free resources
          </p>
        </div>
      </div>

      {/* Bagian gambar */}
      <div className="relative flex items-center justify-center mt-10 w-full">
        <img
          src={imgBlur}
          alt="blur background"
          className="absolute w-[85%] sm:w-[75%] lg:w-[65%] object-contain scale-110"
        />
        <img
          src={imgNoBlur}
          alt="main app"
          className="relative w-[80%] sm:w-[70%] lg:w-[60%] max-w-4xl object-contain"
        />
      </div>
    </div>
  );
}

export default Platform;
