"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import reward from "src/assets/images/reward.png";

const AlhazamButton = () => {
  return (
    <div className="flex justify-center items-center">
      {/* Border box */}
      <div className="border border-gray-700 flex items-center w-[300px] rounded-xl overflow-hidden">
        
        {/* Left side with background color */}
        <div className="bg-secondary/20 flex items-center justify-center px-3 py-3">
          <Image src={reward} alt="reward" width={50} height={50} />
        </div>

        {/* Right side - transparent */}
        <div className="flex-1 flex justify-center "> <Link href="/profile/registration-form"> <button className="text-secondary bg-secondary/20 rounded-lg px-16 py-3 "> AlHazem </button> </Link> </div>
      </div>
    </div>
  );
};

export default AlhazamButton;
