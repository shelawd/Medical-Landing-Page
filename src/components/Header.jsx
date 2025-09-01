import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "../assets/logo.png";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0A0F1C] bg-opacity-90 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <img src={Logo} alt="Logo" className="w-28 h-auto" />

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 text-sm font-medium">
          <a href="#home" className="hover:text-[#38B6FF] transition text-white">Home</a>
          <a href="#about" className="hover:text-[#38B6FF] transition text-white">About</a>
          <a href="#service" className="hover:text-[#38B6FF] transition text-white">Service</a>
          <a href="#packages" className="hover:text-[#38B6FF] transition text-white">Packages</a>
          <a href="#faq" className="hover:text-[#38B6FF] transition text-white">FAQ</a>
        </nav>

        {/* Buttons (desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="font-bold text-sm text-white">Sign Up</button>
          <button className="text-black font-bold bg-[#38B6FF] px-5 py-2 rounded-full text-sm hover:bg-blue-400 transition">
            Log In
          </button>
        </div>

        {/* Hamburger (mobile) */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <nav className="flex flex-col space-y-4 p-6 text-sm font-medium">
            <a href="#home" className="hover:text-[#38B6FF] transition">Home</a>
            <a href="#about" className="hover:text-[#38B6FF] transition">About</a>
            <a href="#service" className="hover:text-[#38B6FF] transition">Service</a>
            <a href="#packages" className="hover:text-[#38B6FF] transition">Packages</a>
            <a href="#faq" className="hover:text-[#38B6FF] transition">FAQ</a>
            <div className="flex flex-col space-y-2 pt-4 border-t">
              <button className="font-bold text-sm text-left">Sign Up</button>
              <button className="text-black font-bold bg-[#38B6FF] px-5 py-2 rounded-full text-sm hover:bg-blue-400 transition w-fit">
                Log In
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
