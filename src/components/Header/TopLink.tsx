
"use client"

import React from 'react';
import Link from 'next/link';

const TopLink = () => {
  return (
    <div>
      <ul className="flex flex-wrap items-center gap-3 sm:gap-5 md:gap-6 text-xs sm:text-sm md:text-base lg:text-md text-primary whitespace-nowrap">
        <li>
          <Link href="https://berain.com.sa/%D8%A7%D9%84%D8%B1%D8%A6%D9%8A%D8%B3%D9%8A%D8%A91/?lang=en" className="cursor-pointer hover:text-secondary transition">
            About Berain
          </Link>
        </li>
        <li>
          <Link href="https://berain.com.sa/%D8%A7%D9%84%D8%AA%D9%88%D8%B8%D9%8A%D9%81/?lang=en" className="cursor-pointer hover:text-secondary transition">
            Career
          </Link>
        </li>
        <li>
          <Link href="https://berain.com.sa/contact/?lang=en" className="cursor-pointer hover:text-secondary transition">
            Contact Us
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default TopLink;
