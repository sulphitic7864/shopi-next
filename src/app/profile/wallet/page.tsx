"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaArrowLeft, FaWallet, FaArrowUp, FaArrowDown } from "react-icons/fa";
import API from "@/axios/api";
import Loader from "@/components/Loader";
import { RootState } from "@/redux/rootReducer";
import { useSelector } from "react-redux";

// Define the type for a single transaction object
interface Transaction {
  sdt: any;
  order_id: number;
  transaction_type: string;
  id: number;
  amount: number;
  date: string;
  reason: string;
  referenceId?: string; // Optional field for a reference number
}

// This is the main component for the wallet page.
interface WalletDetails {
  wallet_balance: number;
  wallet_transactions: Transaction[];
}

const WalletPage: React.FC = () => {
  const [transactions, setTransactions] = useState<WalletDetails | null>(null);
  const [loading, setLoading] = useState(false);

  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const fetchWallet = async () => {
      setLoading(true);
      try {
        const res = await API.getWalletDetails({ user_id: auth?.user?.user_id });
        console.log("response", res.data);
        setTransactions(res.data); // adjust depending on API response structure
      } catch (err) {
        console.error("Error fetching wallet details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWallet();
  }, []);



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
            <h1 className="md:text-lg text-md font-semibold text-gray-800 ml-4">Wallet Details</h1>
          </div>

          {/* Wallet balance card */}
          <div className="bg-white mb-6 flex items-center space-x-4">
            <div className="p-4 bg-purple-100 rounded-full">
              <FaWallet className="text-primary md:text-3xl text-xl" />
            </div>
            <div>
              <p className="md:text-lg text-md font-bold text-primary">
                {"\uFDFC"}{` ${transactions?.wallet_balance?.toFixed(2) || "0.00"}`}
              </p>
              <p className="md:text-lg text-sm text-gray-600">Current Balance</p>
            </div>
          </div>

          {/* List of transaction cards */}
          <div className="space-y-4 md:max-h-[150vh] md:p-4 overflow-y-auto">
            {transactions?.wallet_transactions?.map((transaction) => (
              <div
                key={transaction.id}
                // Dynamic border color based on transaction type
                className={`bg-white rounded-xl shadow-lg p-6 border ${
                  transaction?.transaction_type === "credit" ? "border-green-500" : "border-red-500"
                } transition-shadow duration-300`}
              >
                {/* Top section with hash, amount, and arrow */}
                <div className="flex justify-between items-center mb-2">
                  <p className="text-gray-800 font-bold">
                    {"# "}{transaction?.order_id}
                  </p>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-md font-normal`}
                    >
                      {transaction?.transaction_type === "credit" ? "+" : "-"} SAR {transaction.amount}
                    </span>
                    {/* Dynamic arrow icon based on transaction type */}
                    {transaction.transaction_type === "credit" ? (
                        <FaArrowDown className="text-green-500 rotate-45" />
                    ) : (
                        <FaArrowUp className="text-red-500 rotate-45" />
                    )}
                  </div>
                </div>

                {/* Date and reason section */}
                <p className="text-neutral-400 font-semibold text-sm">{transaction?.sdt}</p>
                <p className="text-gray-600 mt-2">
                  <span className="font-semibold">Reason :</span> {transaction.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default WalletPage;
