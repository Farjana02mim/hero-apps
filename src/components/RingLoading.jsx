import React from 'react'
import { RingLoader } from 'react-spinners'

const RingLoading = () => {
  return (
    <div className='fixed inset-0 flex justify-center items-center bg-white z-50'>
      <RingLoader color={'#00D390'} size={120} />
    </div>
  )
}

export default RingLoading;
