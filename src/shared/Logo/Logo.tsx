"use client"

import Link from 'next/link';
import type { FC } from 'react';
import React from 'react';
import Image from 'next/image';
import logo from '@/images/logo.png';

interface LogoProps {
  className?: string;
}

const Logo: FC<LogoProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <Link href="/" className="flex items-center gap-2 cursor-pointer">
        <Image src={logo} alt="logo" width={250} height={30} />
      </Link>
    </div>
  );
};

export default Logo;
