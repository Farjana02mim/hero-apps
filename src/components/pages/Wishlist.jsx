import React, { useState } from 'react'
import { loadWishlist, uninstalledFromWishlist } from '../utils/localStorage'

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(() => loadWishlist())
  const [sortOrder, setSortOrder] = useState('none')

  if (!wishlist.length) return <p>No Data Available</p>

  const sortedItem = (() => {
    if (sortOrder === 'size-asc') {
      return [...wishlist].sort((a, b) => a.price - b.price)
    } else if (sortOrder === 'size-desc') {
      return [...wishlist].sort((a, b) => b.size - a.size)
    } else {
      return wishlist
    }
  })()

  const handleRemove = id => {
    // remove from localstorage
    uninstalledFromWishlist(id)
    // for ui instant update
    setWishlist(prev => prev.filter(a => a.id !== id))
  }


  return (
    <div className='space-y-6'>
      <div className='flex justify-between py-5 items-center'>
        <h1 className='text-3xl font-semibold'>
          Wishlist{' '}
          <span className='text-sm text-gray-500'>
            ({sortedItem.length}) Apps Found.
          </span>
        </h1>

        <label className='form-control w-full max-w-xs'>
          <select
            className='select select-bordered'
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
          >
            <option value='none'>Sort by Size</option>
            <option value='size-asc'>Low-&gt;High</option>
            <option value='size-desc'>High-&gt;Low</option>
          </select>
        </label>
      </div>
      <div className='space-y-3'>
        {sortedItem.map(a => (
          <div key={a.id} className='card card-side bg-base-100 shadow border'>
            <figure>
              <img
                className='w-40 h-28 object-cover'
                src={a.image}
                alt={a.title}
              />
            </figure>
            <div className='card-body'>
              <h3 className='card-title'>{a.title}</h3>
              <p className='text-base-content/70'>{a.downloads}</p>
            </div>
            <div className='pr-4 flex items-center gap-3'>
              <div className='font-semibold'>${a.ratingAvg}</div>
              <button
                onClick={() => handleRemove(a.id)}
                className='btn btn-outline'
              >
                Uninstall
              </button>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default Wishlist
