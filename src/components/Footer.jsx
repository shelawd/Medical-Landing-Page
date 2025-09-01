import React from "react";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import logoWeb from "../assets/logo.png";

const ArrowRightIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M14 5l7 7m0 0l-7 7m7-7H3"
    ></path>
  </svg>
);

function Footer() {
  return (
    <footer className="bg-[#0a0f1f] text-gray-300">
      <div className="container mx-auto px-6 py-16">
        <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 */}
          <div>
            <div className="flex items-center space-x-2">
              <img src={logoWeb} alt="" />
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Don't miss the latest news and exclusive tips! Subscribe to our
              newsletter now and always stay ahead in the world of health and
              technology.
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Receive updates, promotions, notices, news, and much more!
            </p>
            <div className="mt-6 relative">
              <input
                type="email"
                placeholder="Enter your Email"
                className="w-full bg-transparent border border-[#2B7DBA] rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#2B7DBA] hover:text-white">
                <ArrowRightIcon />
              </button>
            </div>
            <p className="mt-8 text-xs text-gray-500">
              © 2024 Danielle Fragas. All Rights Reserved.
            </p>
          </div>

          {/* Column 2 */}
          <div className="lg:justify-self-center">
            <ul className="space-y-4">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Plans
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="lg:justify-self-center">
            <ul className="space-y-4">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Social Networks
            </h3>
            <div className="flex space-x-4 mt-4">
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 bg-[#38B6FF] rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 bg-[#38B6FF] rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors"
              >
                <FaFacebookF size={20} />
              </a>
              <a
                href="#"
                aria-label="TikTok"
                className="w-10 h-10 bg-[#38B6FF] rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors"
              >
                <FaTiktok size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
