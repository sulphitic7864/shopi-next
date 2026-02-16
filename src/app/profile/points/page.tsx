"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaArrowLeft, FaLongArrowAltRight} from "react-icons/fa";
import API from "@/axios/api";
import Loader from "@/components/Loader";
import { FiArrowDownLeft } from "react-icons/fi";
import { AiFillCodeSandboxCircle } from "react-icons/ai";
import { RootState } from "@/redux/rootReducer";
import { useSelector } from "react-redux";
import { useToast } from "@/hooks/use-toast";


const WalletPage: React.FC = () => {
  const [loyaltyDetail, setLoyaltyDetails] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const auth = useSelector((state: RootState) => state.auth);
  const { toast } = useToast();

    useEffect(() => {
    fetchLoyaltyDetails();
  }, []);

  const fetchLoyaltyDetails = async () => {
    setLoading(true);
    try {
      const res = await API.getLoyaltyDetails({
        user_id: auth.user?.user_id,
      });
      console.log("response getLoyaltyDetails", res.data);
      if(res.data?.Code == 200){
        setLoyaltyDetails(res.data);
      }else{
        toast({
          title: "Error",
          description: res.data?.message || "Error fetching getLoyaltyDetails:",
          variant: "destructive",
        });
      }
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.data?.message || "Error fetching getLoyaltyDetails:",
        variant: "destructive",
      });
      console.error("Error fetching getLoyaltyDetails:", err);
    } finally {
      setLoading(false);
    }
  };



  return (
    <>
    {loading && <Loader loading={loading} />}
      {/* Main container with Tailwind CSS for styling */}
      <div className="bg-gray-100 min-h-screen p-2 font-sans">
        <div className="max-w-4xl mx-auto">
          {/* Header with back arrow and page title */}
          <div className="flex items-center mb-2">
            <Link
              href="/profile/view"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              <FaArrowLeft className="text-lg" />
            </Link>
            <h1 className="text-lg font-bold text-primary ml-4">Points</h1>
          </div>

          {/* Wallet balance card */}
          <div className="bg-white mb-6 flex items-center space-x-4">
            <AiFillCodeSandboxCircle size={40} className="text-primary" />
            <div>
              <p className="text-lg font-bold text-primary">
                <h2 className="">
                  {loyaltyDetail.data?.current_points} Points
                </h2>
                {/* {`SAR ${transactions?.wallet_balance.toFixed(2) || "0.00"}`} */}
              </p>
              <p className="text-gray-600">Your current point Balance</p>
            </div>
          </div>
          <div className="flex items-start justify-start gap-x-28 pl-24">
            {/* Earned Points */}
            <div className="flex flex-col items-start">
              {/* Number + Arrow */}
              <div className="flex items-center">
                <p className="text-green-700 font-bold text-3xl mr-2">
                  {loyaltyDetail.data?.total_credit_points}
                </p>
                {/* {console.log("loyaltyDetail",)} */}
                <div className="bg-green-500 p-2 rounded-xl flex items-center justify-center">
                  <FiArrowDownLeft className="text-xl text-white" />
                </div>
              </div>
              {/* Label */}
              <p className="text-gray-700 ml-1">Earned Points</p>
            </div>

            {/* Spent Points */}
            <div className="flex flex-col items-start">
              {/* Number + Arrow */}
              <div className="flex items-center">
                <p className="text-red-700 font-bold text-3xl mr-2">
                  {loyaltyDetail.data?.total_credit_points}
                </p>
                <div className="bg-red-500 p-2 rounded-xl flex items-center justify-center">
                  <FiArrowDownLeft className="text-xl text-white rotate-180" />
                </div>
              </div>
              {/* Label */}
              <p className="text-gray-400 ml-1">Points Spent</p>
            </div>
          </div>
          <div className="mt-5 max-h-[165vh] overflow-y-auto p-4">
            {loyaltyDetail.data?.points_history?.map((point: any, index: any) => {
              return (
                <div
                  key={index}
                  className={`bg-white mt-3 rounded-xl shadow-lg p-5 border transition-shadow duration-300 ${
                    point.type == "debit"
                      ? "border-red-500"
                      : "border-green-500 "
                  }`}
                >
                  <div className="">
                    <div className=" flex gap-3 align-middle items-center mb-2">
                      <span
                        className={`inline-flex items-center justify-center  p-2 rounded-xl ${point.type === "debit" ? "bg-red-500" : "bg-green-500"}`}
                      >
                        <FiArrowDownLeft
                          className={`text-sm text-white ${point.type === "debit" ? "rotate-180" : ""}`}
                        />
                      </span>
                      <p
                        className={`font-semibold ${point.type === "debit" ? "text-red-500" : "text-green-500"}`}
                      >
                        {point?.points}
                      </p>
                    </div>

                    {/* <FiArrowDownLeft className="text-xl text-white rotate-180" /> */}
                    <div className="flex items-center justify-between ">
                      <div className="text-lg text-gray-800 text-left space-y-2">
                        <p>Order number</p>
                        <p>Amount used</p>
                        <p>Transaction Date</p>
                      </div>
                      <span><FaLongArrowAltRight className="text-neutral-500" size={20} /></span>
                      <div className="text-lg text-gray-800 space-y-2">
                        <p>{point?.OrderNumber || "23233"}</p>
                        <p>SAR {point?.points}</p>
                        <p>{point.start_date?.trim() || "No date"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default WalletPage;
