"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  FaArrowLeft,
  FaRegHeart,
  FaHeart,
  FaBell,
  FaCalendarAlt,
  FaClock,
} from "react-icons/fa";
import LikeButton from "@/components/LikeButton";
import Loader from "@/components/Loader";
import API from "@/axios/api";
import { useRouter } from "next/navigation";
import { RootState } from "@/redux/rootReducer";
import { useSelector } from "react-redux";
import { useToast } from "@/hooks/use-toast";
import CancelOrderModel from "./cancelOrderModel";
import ScheduleOrderModal from "./scheduleOrderModal";

// This is the main component for the order page.
const OrderPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"active" | "history" | "favorite">(
    "active"
  );
  const [orders, setOrders] = useState<any[]>([]);
  const [cancelReasons, setCancelReasons] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [showCancelModel, setShowCancelModel] = useState(false);

  const router = useRouter();
  const { toast } = useToast();
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const payload = {
          client_id: auth.user?.user_id,
          ord_id: "",
          page: "",
          user_id: auth.user?.user_id,
        };

        const res = await API.getOrders(payload);
        console.log("Orders fetched:", res.data);
        setOrders(res.data?.rows || []); // Adjust based on your API response
        toast({
          title: "Success!",
          description: "Orders fetched successfully.",
          variant: "success",
          isOutline: true,
        });
      } catch (err: any) {
        console.error("Error fetching orders:", err.code);
        toast({
          title: "Info!",
          description: err?.data?.Message || "No order found.",
          variant: "default",
          isOutline: true,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const { activeOrders, historyOrders, favoriteOrders } = useMemo(() => {
    const active = orders.filter(
      (order) => order.current_status != 4 && order.current_status != 6
    );

    const history = orders.filter(
      (order) => order.current_status == 4 || order.current_status == 6
    );

    const favorite = orders.filter((order) => order.is_favorite == 1);

    return {
      activeOrders: active,
      historyOrders: history,
      favoriteOrders: favorite,
    };
  }, [orders]);

  const getOrdersForTab = () => {
    switch (activeTab) {
      case "active":
        return activeOrders;
      case "history":
        return historyOrders;
      case "favorite":
        return favoriteOrders;
      default:
        return activeOrders;
    }
  };

  const ordersToDisplay = getOrdersForTab();

  const getStatusColor = (status: string) => {
    if (activeTab === "active") {
      return "bg-neutral-200 text-primary"; // Uniform style for Active tab
    }

    switch (status) {
      case "5": // Placed
        return "bg-primary text-white";
      case "4": // Delivered
        return "bg-green-600 text-white"; // Success
      case "6": // Canceled
        return "bg-red-500 text-white";
      case "2": // Confirmed
        return "bg-blue-500 text-white";
      case "3": // Shipped
        return "bg-indigo-500 text-white";
      case "7": // On Hold
      case "8": // On Hold by Sales
      case "10": // On Hold Refund
        return "bg-yellow-500 text-black";
      case "9": // No Answer
      case "11": // Payment refund
      case "12": // Payment pending
      case "14": // Address update pending
        return "bg-orange-500 text-white";
      default:
        return "bg-gray-300 text-gray-800"; // fallback
    }
  };

  const handleCancelModel = () => {
    setShowCancelModel(false);
  };

  const handleCancelOrder = (order: any) => {
    console.log("handleCancelOrder clicked", order);
    setSelectedOrder(order);
    getCancelOrderReasons(order);
  };

  const getCancelOrderReasons = async (order: any) => {
    try {
      const payload = {
        client_id: auth.user?.user_id,
        ord_id: order?.id,
        user_id: auth.user?.user_id,
      };

      const res = await API.getCancelReasons(payload);
      console.log("res getCancelReasons:", res.data);
      setCancelReasons(res.data?.result || []);
      setShowCancelModel(true);
    } catch (err: any) {
      console.error("Error fetching orders:", err.code);
      toast({
        title: "Info!",
        description: err?.data?.Message || "Error while proccess request.",
        variant: "destructive",
        isOutline: true,
      });
    }
  };

  const cancelOrder = async (selectedReason: string, refundType: string) => {
    console.log("selectedReason", selectedReason, "refundType", refundType);
    if (selectedReason === "") {
      toast({
        title: "Error!",
        description: "Please select cancel reason.",
        variant: "destructive",
      });
      return;
    }

    if (refundType === "" && selectedOrder?.delv_type !== "CASH_ON_DELIVERY") {
      toast({
        title: "Error!",
        description: "Please select refund type.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        client_id: auth.user?.user_id,
        order_id: selectedOrder?.id,
        user_id: auth.user?.user_id,
        cancel_reason_id: selectedReason,
        refund_to_bank: refundType == "bank" ? refundType : "",
        refund_to_wallet: refundType == "wallet" ? refundType : "",
      };

      const res = await API.cancelOrder(payload);
      console.log("res cancelOrder:", res.data);
      if (res?.data?.Code == 200) {
        setCancelReasons([]);
        setShowCancelModel(false);
        toast({
          title: "Success!",
          description: res?.data?.Message_en || "Request proccess Successfully.",
          variant: "success",
          isOutline: true,
        });
      } else {
        toast({
          title: "Info!",
          description: res?.data?.Message_en || "Some thing went wrong.",
          variant: "default",
          isOutline: true,
        });
      }
    } catch (err: any) {
      console.error("Error cancelling orders:", err.code);
      toast({
        title: "Info!",
        description: err?.data?.Message || "Error while proccess request.",
        variant: "destructive",
        isOutline: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    {loading && <Loader loading={loading} />}
      <div className="bg-gray-100 min-h-screen font-sans">
        <div className="max-w-4xl mx-auto">
          {/* Header with back arrow and page title */}
          <div className="flex items-center mb-6">
            <Link
              href="/profile/view"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              <FaArrowLeft className="text-lg" />
            </Link>
            <h6 className="md:text-lg text-md font-semibold text-gray-800 ml-4">
              My Orders
            </h6>
          </div>

          {/* Tab navigation */}
          <div className="flex justify-between md:w-fit gap-5 border-gray-200 mb-2">
            <button
              onClick={() => setActiveTab("active")}
              className={`pb-2 font-[500] ${
                activeTab === "active"
                  ? "border-b-2 border-primary text-primary"
                  : "text-neutral-400 hover:text-gray-700"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`pb-2 font-[500] ${
                activeTab === "history"
                  ? "border-b-2 border-primary text-primary"
                  : "text-neutral-400 hover:text-gray-700"
              }`}
            >
              History
            </button>
            <button
              onClick={() => setActiveTab("favorite")}
              className={`pb-2 font-[500] ${
                activeTab === "favorite"
                  ? "border-b-2 border-primary text-primary"
                  : "text-neutral-400 hover:text-gray-700"
              }`}
            >
              Favorite
            </button>
          </div>

          {/* List of order cards based on the active tab */}
          <div className="space-y-4 h-screen md:p-4 overflow-y-scroll">
            {/* <div className="space-y-4 md:h-[75vh] md:p-4 overflow-y-auto"> */}
            {ordersToDisplay.length ? (
              ordersToDisplay.map((order) => (
                <div
                  key={order?.ord_id}
                  className="bg-white rounded-xl border shadow p-6"
                >
                  {/* Top section with order number and status */}
                  <div className="flex justify-between items-center mb-2">
                    <Link href={`/order-details/${order?.id}`} className="">
                      <p className="text-gray-800 font-[500]">
                        # {order?.ord_id}
                      </p>
                    </Link>
                    <span
                      className={`px-4 py-2 rounded-full text-xs font-semibold ${getStatusColor(order?.current_status)}`}
                    >
                      {order?.order_status_en}
                    </span>
                  </div>

                  {/* Date and time section */}
                  <div className="flex items-center justify-between text-neutral-500 text-sm space-x-4 mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <FaCalendarAlt />
                        <span>
                          {new Date(order.ord_date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaClock />
                        <span>
                          {new Date(order.ord_date).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                    <div className="">
                      <span className="text-md font-meduim text-primary">
                        {"\uFDFC"} {order?.ord_total_price}
                      </span>
                    </div>
                  </div>

                  {/* Bottom section with price, favorite icon, and action button */}
                  <div className="flex justify-end items-center">
                    <div className="flex items-center space-x-4">
                      {(activeTab === "favorite" || activeTab === "active") && (
                        <button className="text-gray-400 bg-gray rounded-full hover:text-red-500 transition-colors duration-200">
                          <LikeButton
                            liked={order?.is_favorite == 1 ? true : false}
                            className=""
                          />
                        </button>
                      )}
                      {activeTab === "active" && order?.iscancelable == 1 && (
                        <button
                          onClick={() => handleCancelOrder(order)}
                          className="bg-neutral-200 w-30 border text-neutral-500 px-5 py-2 rounded-full text-xs font-semibold"
                        >
                          <span>Cancel</span>
                        </button>
                      )}
                      {activeTab === "favorite" && order.isreorderable == 1 && (
                        <button className="bg-teal-500 w-30 text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1">
                          <FaBell />
                          <span>Reorder</span>
                        </button>
                      )}
                      {activeTab === "history" && order.current_status == 4 && (
                        <button className="bg-teal-500 w-30 text-white px-4 py-2 rounded-full text-xs font-semibold">
                          Schedule
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray">
                No orders available for this tab.
              </div>
            )}
          </div>
        </div>

        <CancelOrderModel
          show={showCancelModel}
          hide={handleCancelModel}
          cancelReasons={cancelReasons}
          selectedOrder={selectedOrder}
          cancelOrder={cancelOrder}
        />
      </div>
    </>
  );
};

export default OrderPage;
