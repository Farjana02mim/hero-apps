import React from "react";
import AppIcon from "../../assets/fi_5969020.png";
import LinkedinIcon from "../../assets/linkedin.png";
import MessageIcon from "../../assets/message.png";
import FacebookIcon from "../../assets/facebook.png";
import logo from "../../assets/logo.png";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#0B0B0C] text-gray-300 pt-12 mt-3">
      <div className="w-11/12 mx-auto">
        <div className="grid md:grid-cols-5 gap-8 items-start">
          
          {/* About Section */}
          <div className="space-y-3 mr-2 items-start">
            <Link to="/" className="flex gap-1.5 items-center">
          <img className="h-[40px] w-[40px]" src={logo} alt="Hero Logo" />
          <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-bold text-lg">
            HERO.IO
          </h1>
        </Link>
            <p className="text-sm text-[#A1A1AA] leading-relaxed text-justify">
              Hero Apps is an innovative platform that builds modern, fast, and reliable
              mobile and web applications. We focus on delivering user-friendly experiences
              that make your daily life easier and more productive through the power of
              smart technology.
            </p>
          </div>

          {/* Company Section */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li className="hover:text-white cursor-pointer">About Us</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Products Section */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold">Products</h4>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li className="hover:text-white cursor-pointer">Mobile Apps</li>
              <li className="hover:text-white cursor-pointer">Web Solutions</li>
              <li className="hover:text-white cursor-pointer">Developer Tools</li>
            </ul>
          </div>

          {/* Resources Section */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms of Service</li>
              <li className="hover:text-white cursor-pointer">Help Center</li>
            </ul>
          </div>

          {/* Social Links Section */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold">Connect With Us</h4>
            <ul className="space-y-3 text-sm text-[#A1A1AA]">
              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <img src={FacebookIcon} alt="Facebook" className="h-5 w-5" />
                Facebook
              </li>
              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <img src={LinkedinIcon} alt="LinkedIn" className="h-5 w-5" />
                LinkedIn
              </li>
              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <img src={AppIcon} alt="App Icon" className="h-5 w-5" />
                @HeroApps
              </li>
              <li className="flex items-center gap-2">
                <img src={MessageIcon} alt="Message" className="h-5 w-5" />
                support@heroapps.com
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-10">
          <hr className="border-[#2D2D2D]" />
          <div className="text-center text-[#FAFAFA] text-sm mt-6 pb-6">
            © {new Date().getFullYear()} Hero Apps.{" "}
            <br className="block md:hidden" />
            All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
