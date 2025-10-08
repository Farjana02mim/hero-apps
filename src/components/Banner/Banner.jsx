import React from "react";
import GooglePlayIcon from "../../assets/Group (2).png";
import AppStore from "../../assets/fi_5977575.png";
import BannerImage from "../../assets/hero.png";

const Banner = () => {
  return (
    <div className="pt-6 pb-6">
      <div className="text-center items-center space-x-2.5">
        <h1 className="text-[#001931] font-bold text-7xl">
          We Build <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="text-[#627381] text-center mt-3">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br />
          Our goal is to turn your ideas into digital experiences that truly
          make an impact.
        </p>
      </div>
      <div className="flex justify-center items-center gap-4 mt-2">
        <button className="btn bg-[#D2D2D2] border-gray-400">
          <a
            href="https://play.google.com/store/games?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md font-semibold flex items-center gap-2 hover:opacity-90 transition"
          >
            <img src={GooglePlayIcon} className="w-5 h-5" /> Google Play
          </a>
        </button>
        <button className="btn bg-[#D2D2D2] border-gray-400">
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md font-semibold flex items-center gap-2 hover:opacity-90 transition"
          >
            <img src={AppStore} className="w-5 h-5" /> App Store
          </a>
        </button>
      </div>
      <img src={BannerImage} alt="" className="w-[60%] mx-auto mt-6" />
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white">
        <div className="pt-10 pb-10 text-center space-y-3">
          <h1 className="lg:text-5xl md:text-4xl text-2xl font-bold mb-4">
            Trusted by Millions, Built for You
          </h1>
          <div className="flex md:flex-row flex-col justify-center items-center gap-5">
            <div className="space-y-3">
              <p>Total Downloads</p>
              <h1 className="text-6xl font-bold">29.6M</h1>
              <p>21% more than last month</p>
            </div>
            <div className="space-y-3">
              <p>Total Reviews</p>
              <h1 className="text-6xl font-bold">906K</h1>
              <p>46% more than last month</p>
            </div>
            <div className="space-y-3">
              <p>Active Apps</p>
              <h1 className="text-6xl font-bold">132+</h1>
              <p>31 more will Launch</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
