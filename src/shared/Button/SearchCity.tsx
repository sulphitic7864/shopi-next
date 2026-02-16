'use client';

import React from "react";
import { IoSearch } from "react-icons/io5";

const SearchCity = () => {
  return (
    <div className="flex items-center justify-center pt-4 m-0 p-0 ">
      <div className="relative w-[600px]">
      <input
        type="text"
        placeholder="Search Your City"
        className="w-full  rounded-full text-md outline-none bg-white focus:border-gray border dark:bg-neutral-400 focus:ring-0 shadow-lg
"
      />
      <IoSearch
        size={30}
        className="absolute right-4 font-bold text-neutral-50 bg-secondary rounded-full p-1 top-1/2 transform -translate-y-1/2"
      />
      </div>
    </div>
  );
};  

export default SearchCity;
