import React, { useState } from "react";
import useAppsData from "../Hooks/useAppsData";
import { CiSearch } from "react-icons/ci";
import Card from "./Card";
import SkeletonLoader from "../SkeletonLoader";
// import { useLoaderData } from 'react-router';

const AllApps = () => {
  // const allAppsData = useLoaderData()
  // console.log(allAppsData)
  const { apps, loading } = useAppsData();
  const [search, setSearch] = useState("");
  const term = search.trim().toLocaleLowerCase();
  const searchedApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;

  return (
    <div className="bg-[#D2D2D2]">
      <div className="w-11/12 mx-auto pb-10">
        <div className="text-center pt-10 pb-10">
          <h1 className="text-5xl font-bold text-[#001931]">
            Our All Applications
          </h1>
          <p className="text-[#627382] text-[20px] mt-2">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>
        <div className="md:flex md:justify-between py-5 items-center">
          <h1 className="text-3xl font-semibold mb-3 md:mb-0">
            ({searchedApps.length}) Apps Found{" "}
          </h1>

          <label className="input bg-[#D2D2D2]">
            <svg
              className="h-[20px] w-[20px] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
             <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            type='search'
            placeholder='search Apps'
          />
          </label>
        </div>
        {loading ? (
          <SkeletonLoader count={16} />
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
