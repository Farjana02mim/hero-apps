import React from "react";
import GooglePlayIcon from "../../assets/Group (2).png";
import AppStore from "../../assets/fi_5977575.png";
import BannerImage from "../../assets/hero.png";

const Banner = () => {
  return (
    <div className="pt-6 pb-6">
      {/* Heading */}
      <div className="text-center items-center px-4 sm:px-8 md:px-16">
        <h1 className="text-[#001931] font-bold text-3xl sm:text-4xl md:text-5xl lg:text-7xl leading-snug">
          We Build <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="text-[#627381] text-base sm:text-lg md:text-xl mt-3">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br />
          Our goal is to turn your ideas into digital experiences that truly
          make an impact.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-4">
        <a
          href="https://play.google.com/store/games?hl=en"
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-[#D2D2D2] border-gray-400 w-full sm:w-auto flex justify-center items-center gap-2 hover:opacity-90 transition"
        >
          <img src={GooglePlayIcon} className="w-5 h-5" /> Google Play
        </a>
        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-[#D2D2D2] border-gray-400 w-full sm:w-auto flex justify-center items-center gap-2 hover:opacity-90 transition"
        >
          <img src={AppStore} className="w-5 h-5" /> App Store
        </a>
      </div>

      {/* Banner Image */}
      <img
        src={BannerImage}
        alt=""
        className="w-[70%] mx-auto mt-6"
      />

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white">
        <div className="pt-10 pb-10 text-center px-4 sm:px-8 md:px-16 space-y-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Trusted by Millions, Built for You
          </h1>

          <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10">
            <div className="space-y-1">
              <p className="text-sm sm:text-base">Total Downloads</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">29.6M</h1>
              <p className="text-sm sm:text-base">21% more than last month</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm sm:text-base">Total Reviews</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">906K</h1>
              <p className="text-sm sm:text-base">46% more than last month</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm sm:text-base">Active Apps</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">132+</h1>
              <p className="text-sm sm:text-base">31 more will Launch</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
