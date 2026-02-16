"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaArrowLeft, FaCheck, FaTimes } from "react-icons/fa";
import Loader from "@/components/Loader";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import API from "@/axios/api";
import { useToast } from "@/hooks/use-toast";

// Define the type for a single address object
interface Address {
  add_name: string;
  add_id: number;
  add_street_name: string;
  add_city: string;
  add_detail: string;
  id: number;
  city: string;
  street: string;
  fullAddress: string;
  isDefault: boolean;
}

// This is the main component for the address page.
const AddressPage: React.FC = () => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedAddress, setEditedAddress] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const auth = useSelector((state: RootState) => state.auth);
  const { toast } = useToast();

  useEffect(() => {
    if (auth?.address) {
      setLoading(true);
      const storedAddresses = auth?.address || []
      if (storedAddresses && Array.isArray(storedAddresses)) {
        setAddresses(storedAddresses);
      }
      setLoading(false);
    }
  }, []);


  const handleEdit = (address: Address) => {
    setEditingId(address.add_id);
    setEditedAddress(address);
  };

  const handleSaveAddress = async (id: number) => {
    setLoading(true);
    try {
      const res = await API.editAddress({
        building_name: editedAddress?.building_name,
        floor_no: editedAddress?.floor_no,
        house_no: editedAddress?.apartment_no,
        id: editedAddress?.add_id,
        label: editedAddress?.add_name,
        title: editedAddress?.add_detail,
        user_id: auth.user?.user_id,
      });
      console.log("response editAddress", res.data);
      if (res.data?.Code === 200) {
        setAddresses(
          addresses.map((addr) =>
            addr.add_id === id ? { ...addr, add_detail: editedAddress?.add_detail } : addr
          )
        );
        setEditingId(null);
        toast({
          title: "Success",
          description: res.data?.message_en || "Address updated successfully.",
          variant: "success",
        });
      } else {
        toast({
          title: "Error",
          description: res.data?.message || "Failed to update address.",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("Error editAddress:", err);
      toast({
        title: "Error",
        description: "Unable to process request.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Function to handle canceling the edit
  const handleCancel = () => {
    setEditingId(null);
  };

  const getCityName = (cityId: string | number) => {
    if (!auth?.companySetting?.cities) return cityId;
    const city = auth.companySetting.cities.find(
      (c: any) => String(c.city_id) === String(cityId)
    );
    return city ? city.city_title_en : cityId; // 👈 use city_title_ar if you need Arabic
  };

  return (
    <>
    {loading && <Loader loading={loading} />}
      {/* Main container with Tailwind CSS for styling */}
      <div className="bg-[hsl(var(--background))] min-h-screen font-sans">
        <div className="max-w-4xl mx-auto">
          {/* Header with back arrow and page title */}
          <div className="flex items-center mb-6">
            <Link
              href="/profile"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              <FaArrowLeft className="text-lg" />
            </Link>
            <h6 className="md:text-lg text-md font-semibold text-gray-800 ml-4">
              Addresses
            </h6>
          </div>

          {/* Grid to display address cards */}
          {addresses.length ? (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1 md:max-h-[160vh] overflow-y-auto md:p-4">
            {addresses.map((address) => (
              <div
                key={address.add_id}
                className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow duration-300"
              >
                {/* Check if the card is in editing mode */}
                {editingId === address.add_id ? (
                  // Render the editable state
                  <div className="flex flex-col space-y-4">
                    {/* Header with city, default status, and save/cancel buttons */}
                    <div className="flex items-center justify-between space-x-5">
                      <div className="flex items-center space-x-5">
                        <h2 className="text-xl font-semibold text-primary">
                          {getCityName(address.add_city)}
                        </h2>

                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleSaveAddress(address.add_id)}
                            className="text-green-500 hover:text-green-700 transition-colors duration-200"
                            aria-label="Save changes"
                          >
                            <FaCheck className="text-lg" />
                          </button>
                          <button
                            onClick={handleCancel}
                            className="text-red-500 hover:text-red-700 transition-colors duration-200"
                            aria-label="Cancel editing"
                          >
                            <FaTimes className="text-lg" />
                          </button>
                        </div>
                      </div>

                      <div className="w-full max-w-md">
                        {/* Input field for the editable address */}
                        <input
                          type="text"
                          value={editedAddress?.add_detail || ""}
                          onChange={(e) => setEditedAddress({
                            ...editedAddress,
                            add_detail: e.target.value,
                          })}
                          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    </div>

                    {/* Display the street information (not editable) */}
                    <p className="text-gray-600 text-base">
                      {address.add_street_name}
                    </p>
                    <p className="text-gray-800 text-lg font-medium">
                      {address?.add_detail}
                    </p>
                  </div>
                ) : (
                  // Render the default view
                  <div className="flex flex-col space-y-4">
                    {/* Header with city and edit button */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <h2 className="text-xl font-semibold text-primary">
                          {getCityName(address.add_city)}
                        </h2>
                        {/* {address.isDefault && (
                          <FaCheckCircle className="text-green-500 text-sm" />
                        )} */}
                      </div>
                      <button
                        onClick={() => handleEdit(address)}
                        className="text-primary font-semibold hover:text-primary/80 transition-colors duration-200"
                      >
                        Edit
                      </button>
                    </div>
                    {/* Display the full address details */}
                    <p className="text-gray-600 text-base">
                      {address.add_name}
                    </p>
                    <p className="text-gray-800 text-lg font-medium">
                      {address.add_detail}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64">
              <p className="text-neutral-500 text-lg">No addresses found.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AddressPage;
