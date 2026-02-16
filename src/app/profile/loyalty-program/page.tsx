"use client";

import React, { useState, useEffect } from "react";
import { CiWallet } from "react-icons/ci";
import { GoGift } from "react-icons/go";
import Link from "next/link";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import API from "@/axios/api";
import Button from "@/shared/Button/Button";
import Loader from "@/components/Loader";

const Loyalty = () => {
  const [loyaltyProgramData, setLoyaltyProgramData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLoyaltyProgramData = async () => {
      setLoading(true);
      try {
        const res = await API.getloyaltyProgramData({
          user_id: "1",
        });
        console.log("response getLoyaltyProgramData", res.data);
        setLoyaltyProgramData(res.data);
      } catch (err) {
        console.error("Error fetching getLoyaltyProgramData:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLoyaltyProgramData();
  }, []);

  return (
    <>
      {loading && <Loader loading={loading} />}
      <div className="space-y-6 w-11/12 mx-auto">
        {/* First Row */}
        <div className="flex justify-between gap-6">
          {/* Left Block */}
          <div className="w-1/2">
            <div className="w-full h-[100px] flex items-start justify-between bg-secondary/10 rounded-tl-xl rounded-tr-xl">
              <div className="flex items-center pl-2 text-lg mt-3">
                <CiWallet className="bg-white text-secondary" />
                <p className="bg-gray-700 px-2 ml-2">My Wallet</p>
              </div>
              <div className="mt-3">
                <p className="px-1 text-lg">0</p>
              </div>
            </div>
            <div className="w-full h-[65px] bg-secondary/15 text-center rounded-bl-xl rounded-br-xl">
              <Link href="/profile/wallet">
                <Button
                  sizeClass="px-6 py-2"
                  className="mt-2 mb-2 text-secondary font-medium text-lg border-2 rounded-full border-secondary"
                >
                  Details
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Block */}
          <div className="w-1/2">
            <div className="w-full h-[100px] flex items-start justify-between bg-secondary/10 rounded-tl-xl rounded-tr-xl">
              <div className="flex items-center pl-2 text-lg mt-3">
                <CiWallet className="bg-white text-secondary" />
                <p className="bg-gray-700 px-2 ml-2">Points</p>
              </div>
              <div className="mt-3">
                <p className="px-1 text-lg font-medium">
                  {loyaltyProgramData?.current_points}
                </p>
              </div>
            </div>
            <div className="w-full h-[65px] bg-secondary/15 text-center rounded-bl-xl rounded-br-xl">
              <Button
                href={"/profile/points"}
                sizeClass="px-6 py-2"
                className=" mt-2 mb-2 text-secondary font-medium text-lg border-2 rounded-full px-6 py-2 border-secondary"
              >
                Details
              </Button>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="flex justify-between gap-6">
          {/* Left Block */}
          <div className="w-1/2">
            <div className="w-full h-[50px] flex items-start justify-between bg-secondary/10 rounded-tl-xl rounded-tr-xl">
              <div className="flex items-center pl-2 text-base mt-3">
                <GoGift className="bg-white text-secondary" />
                <p className="bg-gray-700 px-2 ml-2">Free Items</p>
              </div>
              <div className="mt-3">
                <p className="px-1 text-base font-semibold">0 Free items</p>
              </div>
            </div>
            <div className="w-full h-[20px] bg-secondary/15 text-center rounded-bl-xl rounded-br-xl">
              <button className="mt-2 mb-2 font-normal px-6 py-2"></button>
            </div>
          </div>

          {/* Right Block */}
          <div className="w-1/2">
            <div className="w-full h-[50px] flex items-start justify-between bg-secondary/10 rounded-tl-xl rounded-tr-xl">
              <div className="flex items-center pl-2 text-base mt-3">
                <GoGift className="bg-white text-secondary" />
                <p className="bg-gray-700 px-2 ml-2">Gift Items</p>
              </div>
              <div className="mt-3">
                <p className="px-1 text-base font-semibold">0 Gift items</p>
              </div>
            </div>
            <div className="w-full h-[20px] bg-secondary/15 text-center rounded-bl-xl rounded-br-xl">
              <button className="mt-2 mb-2 text-secondary font-normal text-lg rounded-full px-6 py-2 ">
                {/* optional text */}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loyalty;
