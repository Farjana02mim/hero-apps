import React, { useState, useEffect } from "react";
import useAppsData from "../Hooks/useAppsData";
import { CiSearch } from "react-icons/ci";
import Card from "./Card";
import SkeletonLoader from "../SkeletonLoader";
import { RingLoader } from "react-spinners";

const AllApps = () => {
  const { apps, loading } = useAppsData();
  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  const term = search.trim().toLowerCase();

  // Show loader while typing in search box
  useEffect(() => {
    if (term) {
      setSearchLoading(true);
      const timer = setTimeout(() => setSearchLoading(false), 500);
      return () => clearTimeout(timer);
    } else {
      setSearchLoading(false);
    }
  }, [term]);

  const searchedApps = term
    ? apps.filter((app) => app.title.toLowerCase().includes(term))
    : apps;

  const handleShowAll = () => setSearch("");

  return (
    <div className="w-11/12 mx-auto pb-10">
      {/* Header Section */}
      <div className="text-center pt-10 pb-10">
        <h1 className="text-5xl font-bold text-[#001931]">
          Our All Applications
        </h1>
        <p className="text-[#627382] text-[20px] mt-2">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      {/* Search Section */}
      <div className="md:flex md:justify-between py-5 items-center">
        <h1 className="text-3xl text-center md:text-start font-semibold mb-3 md:mb-0">
          ({searchedApps.length}) Apps Found
        </h1>

        <label className="input bg-[#D2D2D2] mx-auto md:mx-0 flex items-center gap-2 px-2 py-1 rounded-md">
          <CiSearch className="h-5 w-5 opacity-50" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search Apps"
            className="bg-transparent outline-none w-full"
          />
        </label>
      </div>

      {/* Apps Section */}
      <div className="min-h-[300px] flex justify-center items-center">
        {loading ? (
          <SkeletonLoader count={16} />
        ) : searchLoading ? (
          <RingLoader color="#00D390" size={70} />
        ) : searchedApps.length === 0 ? (
          <div className="text-center mt-20 space-y-4 items-center mb-14">
            <p className="text-5xl font-semibold text-gray-700">No Apps Found</p>
            <button
              onClick={handleShowAll}
              className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-6 py-2 rounded-md"
            >
              Show All Apps
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {searchedApps.map((app) => (
              <Card key={app.id} app={app} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllApps;
