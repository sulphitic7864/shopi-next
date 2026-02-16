"use client"

import React from 'react'
import { GoArrowRight } from "react-icons/go";
import Button from './Button';

const Loyaltybtn = () => {
  return (
    <div>
      <div className="mt-3 flex  items-center justify-center">
        <Button href='/profile/loyalty-program' sizeClass='px-10  py-2' className="text-white bg-secondary rounded-full font-normal border border-1 border-gray-50 flex text-center gap-3 " >
          Loyalty Program 
            <GoArrowRight className='mt-1 font-bold ' />
        </Button>
      </div>
    </div>
  )
}

export default Loyaltybtn
