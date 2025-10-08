import React from "react";
import Banner from "../Banner/Banner";
import TrendingApp from "../pages/TrendingApp";
import { Link, useLoaderData } from "react-router";
import Card from "../pages/Card"

const Home = () => {
  const appsData = useLoaderData();
  // console.log(appsData)
  return (
    <div className="min-h-20 bg-[#D2D2D2]">
      <Banner></Banner>
      <TrendingApp></TrendingApp>
      <div className="w-11/12 mx-auto pb-10">
        <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 gap-4">
        
      {appsData.map((app) => (
        <Card key={app.id} app={app}></Card>
      ))}

      </div>
      </div>
      <div className="w-11/12 mx-auto flex justify-center items-center pb-10">
        <Link className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white" to='/apps'>Show All</Link>
      </div>
    </div>
  );
};

export default Home;
