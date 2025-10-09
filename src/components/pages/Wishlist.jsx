import React, { useState } from "react";
import { loadWishlist, uninstalledFromWishlist } from "../utils/localStorage";
import Error from '../../assets/App-Error.png'
import DownloadIcon from "../../assets/icon-downloads.png";
import RatingsIcon from "../../assets/icon-ratings.png";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(() => loadWishlist());
  const [sortOrder, setSortOrder] = useState("none");

 if (!wishlist.length)
  return (
    <div className="flex flex-col justify-center items-center h-[60vh] mt-7 mb-7">
      <img className='h-[300px] w-[300px]' src={Error} alt="" />
      <h2 className="text-2xl sm:text-3xl font-semibold text-[#001931] mb-2">
        No Apps Found
      </h2>
      <p className="text-[#627382] text-base sm:text-lg">
        Your wishlist is empty. Explore and add trending apps!
      </p>
    </div>
  );


  const sortedItem = (() => {
    if (sortOrder === "downloads-asc") {
      return [...wishlist].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "downloads-desc") {
      return [...wishlist].sort((a, b) => b.downloads - a.downloads);
    } else {
      return wishlist;
    }
  })();

  const handleRemove = (id) => {
    uninstalledFromWishlist(id);
    setWishlist((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="w-11/12 mx-auto py-12">
        {/* Header */}
        <div className="text-center pb-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001931]">
            Your Installed Apps
          </h1>
          <p className="text-[#627382] text-sm sm:text-base md:text-[20px] mt-2">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        {/* Sort & Apps count */}
        <div className="flex flex-col md:flex-row justify-between py-5 items-start md:items-center gap-4 md:gap-0">
          <h1 className="text-xl mx-auto md:mx-0 sm:text-2xl font-semibold">
            {sortedItem.length} Apps Found
          </h1>

          <label className="form-control mx-auto md:mx-0 bg-[#D2D2D2] w-full max-w-xs">
            <select
              className="select select-bordered text-[#627382] bg-[#D2D2D2]"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option className="text-[#627382]" value="none">Sort by Size</option>
              <option className="text-[#627382]" value="downloads-asc">Low-&gt;High</option>
              <option className="text-[#627382]" value="downloads-desc">High-&gt;Low</option>
            </select>
          </label>
        </div>

        {/* Wishlist Cards */}
        <div className="space-y-3">
          {sortedItem.map((a) => (
            <div
              key={a.id}
              className="card flex flex-col md:flex-row items-center bg-base-100 shadow p-4"
            >
              {/* App Image */}
              <figure className="flex-shrink-0">
                <img
                  className="w-20 h-20 sm:w-24 sm:h-24 md:w-20 md:h-20 object-cover rounded-md"
                  src={a.image}
                  alt={a.title}
                />
              </figure>

              {/* App Info */}
              <div className="card-body flex-1 p-4 md:py-0 text-center md:text-left">
                <h3 className="text-lg sm:text-xl md:text-[20px] font-medium text-[#001931]">
                  {a.title}
                </h3>
                <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mt-2">
                  <span className="text-[#00D390] flex gap-1.5 items-center">
                    <img className="h-4 w-4" src={DownloadIcon} alt="" />{a.downloads} M
                  </span>
                  <span className="text-[#FF8811] flex gap-1.5 items-center">
                    <img className="h-4 w-4" src={RatingsIcon} alt="" /> {a.ratingAvg}
                  </span>
                  <span className="text-[#627382]">{a.size} MB</span>
                </div>
              </div>

              {/* Uninstall Button */}
              <div className="mt-3 md:mt-0 md:ml-auto w-full md:w-auto flex justify-center md:justify-end">
                <button
                  onClick={() => handleRemove(a.id)}
                  className="btn btn-outline bg-[#00D390] text-white w-full md:w-auto"
                >
                  Uninstall
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
