import React from 'react'
import { useParams } from 'react-router'
import useAppsData from '../Hooks/useAppsData'
import DownloadIcon from "../../assets/icon-downloads.png"
import RatingsIcon from "../../assets/icon-ratings.png"
import ReviewIcon from "../../assets/icon-review.png"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import AppDetailsButton from './AppDetailsButton'

const AppDetails = () => {
  const { id } = useParams()
  const { apps, loading } = useAppsData()

  const app = apps.find(a => a.id === Number(id))

  if (loading) return <p>Loading.......</p>
  if (!app) return <p>No App Found</p>

  const { title, image, downloads, ratingAvg, companyName, reviews, ratings, description } = app

  return (
    <div className='w-11/12 mx-auto my-16 space-y-10'>
      {/* App Details Card */}
      <div className='flex md:flex-row flex-col items-center md:gap-14'>
        <figure className='overflow-hidden'>
          <img className='w-[275px] h-[275px] object-cover' src={image} alt='app details' />
        </figure>

        <div className='space-y-4 mt-4 md:mt-0'>
          <h2 className='text-2xl md:text-3xl font-bold text-[#001931]'>{title}</h2>
          <p className='text-[#627382] text-[20px] border-b-1 border-gray-400 pb-4'>
            Developed by <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>{companyName}</span>
          </p>

          <div className='grid grid-cols-3 md:gap-6 gap-4 mt-3'>
            <div className='items-center gap-3'>
              <img src={DownloadIcon} alt='' className='w-6 h-6' />
              <div>
                <p className='text-[#001931]'>Downloads</p>
                <p className='text-[#001931] font-extrabold text-[25px] md:text-[40px]'>{downloads} M</p>
              </div>
            </div>

            <div className='items-center gap-3'>
              <img src={RatingsIcon} alt='' className='w-6 h-6' />
              <div>
                <p className='text-[#001931]'>Average Ratings</p>
                <p className='text-[#001931] font-extrabold text-[25px] md:text-[40px]'>{ratingAvg}</p>
              </div>
            </div>

            <div className='items-center gap-3'>
              <img src={ReviewIcon} alt='' className='w-6 h-6' />
              <div>
                <p className='text-[#001931]'>Total Reviews</p>
                <p className='text-[#001931] font-extrabold text-[25px] md:text-[40px]'>{reviews} K</p>
              </div>
            </div>
          </div>

<div className='card-actions justify-center md:justify-start'>
  <AppDetailsButton app={app} />
</div>
        </div>
      </div>

      {/* Ratings Chart */}
      <div className='border-t-1 border-b-1 border-gray-400'>
        <h3 className='text-2xl font-semibold mt-4 mb-4'>Ratings</h3>
        <ResponsiveContainer width='100%' height={300}>
          <BarChart
            data={[...ratings].reverse()}
            layout='vertical'
            margin={{ top: 20, right: 30, left: 50, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis type='number' />
            <YAxis dataKey='name' type='category' />
            <Tooltip />
            <Bar dataKey='count' fill='#FF8C00' barSize={25} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Description Section */}
      <div className=''>
        <h3 className='text-2xl font-semibold mb-3'>Description</h3>
        <p className='text-gray-700 leading-relaxed'>{description}</p>
      </div>
    </div>
  )
}

export default AppDetails
