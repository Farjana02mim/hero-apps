import React from 'react'
import Error from '../../assets/App-Error.png'
import { Link } from 'react-router';


const ErrorApp = () => {

  return (
    <>
      <div className='flex flex-col justify-center items-center text-center m-14 space-y-6'>
        <img className='h-[300px] w-[300px]' src={Error} alt="" />
        <h1 className='text-5xl font-semibold'>App not found!</h1>
        <p className='text-[#627382] text-[20px]'>The app you are looking for does not exist or has been removed.</p>
        <Link to={'/'} className="ml-4 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded-md">Go Home!</Link>
      </div>
    </>
  )
}

export default ErrorApp;
