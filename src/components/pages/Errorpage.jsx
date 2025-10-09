import React from 'react'
import Navbar from '../Header/Navbar'
import Footer from '../Footer/Footer'
import Error from '../../assets/error-404.png'
import { Link } from 'react-router'


const ErrorPage = () => {

  return (
    <>
      <div className='flex flex-col justify-center items-center text-center m-14 space-y-6'>
        <img className='h-[300px] w-]300px]' src={Error} alt="" />
        <h1 className='text-5xl font-semibold'>Oops, page not found!</h1>
        <p className='text-[#627382] text-[20px]'>The page you are looking for is not available.</p>
        <Link to={'/'} className="ml-4 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded-md">Go Home!</Link>
      </div>
    </>
  )
}

export default ErrorPage
