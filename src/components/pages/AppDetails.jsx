import React from 'react'
import { useParams } from 'react-router'
import useAppsData from '../Hooks/useAppsData'
import DownloadIcon from "../../assets/icon-downloads.png"
import RatingsIcon from "../../assets/icon-ratings.png"
import ReviewIcon from "../../assets/icon-review.png"
import { installedList } from '../utils/localStorage'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'

const AppDetails = () => {
  const { id } = useParams()
  const { apps, loading } = useAppsData()

  const app = apps.find(a => a.id === Number(id))

  if (loading) return <p>Loading.......</p>
  if (!app) return <p>No App Found</p>

  const { title, image, downloads, ratingAvg, companyName, reviews, size, ratings, description } = app

  return (
    <div className='w-11/12 mx-auto my-10 space-y-10'>
      {/* App Details Card */}
      <div className='card bg-base-100 border shadow-sm'>
        <figure className='h-84 overflow-hidden'>
          <img className='w-full object-cover' src={image} alt='app details' />
        </figure>

        <div className='card-body space-y-4'>
          <h2 className='card-title text-3xl font-semibold'>{title}</h2>
          <p className='text-gray-600'>
            Developed by <span className='font-medium'>{companyName}</span>
          </p>
          <hr />

          <div className='grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6'>
            <div className='flex items-center gap-3'>
              <img src={DownloadIcon} alt='' className='w-6 h-6' />
              <div>
                <p className='font-semibold'>Downloads</p>
                <p>{downloads} M</p>
              </div>
            </div>

            <div className='flex items-center gap-3'>
              <img src={RatingsIcon} alt='' className='w-6 h-6' />
              <div>
                <p className='font-semibold'>Average Ratings</p>
                <p>{ratingAvg} ★</p>
              </div>
            </div>

            <div className='flex items-center gap-3'>
              <img src={ReviewIcon} alt='' className='w-6 h-6' />
              <div>
                <p className='font-semibold'>Total Reviews</p>
                <p>{reviews} K</p>
              </div>
            </div>
          </div>

          <div className='card-actions justify-end'>
            <button
              onClick={() => installedList(app)}
              className='btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white'
            >
              Install Now ({size} MB)
            </button>
          </div>
        </div>
      </div>

      {/* Ratings Chart */}
      <div className='bg-white p-6 shadow rounded-xl'>
        <h3 className='text-2xl font-semibold mb-4'>Ratings</h3>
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
      <div className='bg-white p-6 shadow rounded-xl'>
        <h3 className='text-2xl font-semibold mb-3'>Description</h3>
        <p className='text-gray-700 leading-relaxed'>{description}</p>
      </div>
    </div>
  )
}

export default AppDetails
