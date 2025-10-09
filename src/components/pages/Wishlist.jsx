import React, { useState } from "react";
import { loadWishlist, uninstalledFromWishlist } from "../utils/localStorage";
import DownloadIcon from "../../assets/icon-downloads.png"
import RatingsIcon from "../../assets/icon-ratings.png"


const Wishlist = () => {
  const [wishlist, setWishlist] = useState(() => loadWishlist());
  const [sortOrder, setSortOrder] = useState("none");

  if (!wishlist.length) return <p>No Data Available</p>;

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
    // remove from localstorage
    uninstalledFromWishlist(id);
    // for ui instant update
    setWishlist((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="w-11/12 mx-auto py-12">
        <div className="text-center pb-4">
          <h1 className="text-5xl font-bold text-[#001931]">
            Your Installed Apps
          </h1>
          <p className="text-[#627382] text-[20px] mt-2">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
      <div className="flex justify-between py-5 items-center">
        <h1 className="text-2xl font-semibold">
            {sortedItem.length} Apps Found
        </h1>

        <label className="form-control bg-[#D2D2D2] w-full max-w-xs">
          <select
            className="select select-bordered text-[#627382] bg-[#D2D2D2]"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option className="text-[#627382]" value="none">Sort by Size</option>
            <option className="text-[#627382]"  value="downloads-asc">Low-&gt;High</option>
            <option className="text-[#627382]"  value="downloads-desc">High-&gt;Low</option>
          </select>
        </label>
      </div>
      <div className="space-y-3">
        {sortedItem.map((a) => (
          <div key={a.id} className="card card-side bg-base-100 shadow">
            <figure>
              <img
                className="w-[80px] h-[80px] object-cover pl-[16px] py-2.5"
                src={a.image}
                alt={a.title}
              />
            </figure>
            <div className="card-body">
              <h3 className="text-[20px] font-medium text-[#001931]">{a.title}</h3>
              <div className="flex items-center gap-5">
                <span className="text-[#00D390] flex gap-1.5"><img className='h-[15px] w-[15px]' src={DownloadIcon} alt="" />{a.downloads} M</span>
              <span className='text-[#FF8811] flex gap-1.5'><img className='h-[15px] w-[15px]' src={RatingsIcon}></img> {a.ratingAvg}</span>
              <span className="text-[#627382]">{a.size} MB</span>
              </div>
            </div>
            <div className="pr-4 flex items-center gap-3">
              
              <button
                onClick={() => handleRemove(a.id)}
                className="btn btn-outline bg-[#00D390] text-white"
                disabled={false} // optionally, install state check kora jay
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
