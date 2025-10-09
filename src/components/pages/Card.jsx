import React from 'react';
import DownloadIcon from "../../assets/icon-downloads.png"
import RatingsIcon from "../../assets/icon-ratings.png"
import { Link } from 'react-router';

const Card = ({app}) => {
  // console.log(app)

const {title, image, downloads, ratingAvg ,id} = app;

    return (

          <Link to={`/appDetails/${id}`} className="card bg-base-100 shadow-md hover:scale-105 transition ease-in-out">
  <div className='p-4'>
    <figure>
    <img className='w-full h-[250px] rounded-xl'
      src={image}
      alt="App" />
  </figure>
  <div className="">
    <h2 className="text-[20px] font-medium text-[#001931] mb-2 mt-2">{title}</h2>
    <div className='flex justify-between items-center'>
      <button className='badge bg-[#F1F5E8] text-[#00D390]'><img className='h-[15px] w-[15px]' src={DownloadIcon} alt="" /> {downloads} M</button>
      <button className='badge bg-[#FFF0E1] text-[#FF8811]'><img className='h-[15px] w-[15px]' src={RatingsIcon}></img> {ratingAvg}</button>
    </div>
    
  </div>
  </div>
</Link>
    );
};

export default Card;