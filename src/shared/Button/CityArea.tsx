'use client';

import React from 'react'

const CityArea = () => {
  return (
    <div className='flex gap-3 pt-4 items-center justify-center'>
      <h3>City:</h3>
      <h3>Area:</h3>
      <h3>Country:</h3>
      <select
        className="pl-6 pr-10 py-2 rounded-full text-md bg-white focus:border-gray border  focus:ring-0 shadow-lg
"
      >
        <option>-- Select City --</option>
        <option value="1">Saudi Arabia</option>
        <option value="2">Behrain</option>
        <option value="3">Kuwait</option>
      </select>
    </div>
  )
}

export default CityArea