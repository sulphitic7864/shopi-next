"use client";

import React, { useEffect, useState } from "react";
import Language from "../Language";
import Link from "next/link";
import DarkModeToggle from "../DarkModeToggle";
import SearchIcon from "../SearchIcon";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/rootReducer";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { updateCurrentAddress } from "@/redux/features/authSlice";
import { updateCart } from "@/redux/features/cartSlice";
import Select from "@/shared/Select/Select";
import { useRouter } from "next/navigation";

const TopNav = () => {
  const [mounted, setMounted] = useState(false);

  const dispatch = useDispatch();
  const router = useRouter();
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const handleAddressChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;

    const confirmChange = window.confirm(
      "Some Products may be removed from your cart due to inavailability if you change the area. Continue changing the area?"
    );

    if (!confirmChange) return;

    if (selectedValue === "current-temp") return;
    // 🔹 find by add_area (since you want to compare against it)
    const selectedAddress =
      auth.currentFlow === "home"
        ? auth.address.find(
            (addr: any) => addr.add_id.toString() === selectedValue
          )
        : auth.mosqueData.find((addr: any) => addr.vicinity === selectedValue);
    console.log("selectedAddress", selectedAddress);

    if (selectedValue === "choose") {
      router.push("/");
      return;
    }

    if (selectedAddress) {
      dispatch(updateCurrentAddress(selectedAddress));
      dispatch(updateCart([]));
      router.push("/products");
    }
  };

  return (
    <div className="hidden bg-primary py-3 lg:block">
      <div className="container flex items-center justify-between text-sm text-white">
        <div className="flex items-center gap-5 divide-neutral-100">
          {/* Phone */}
          {auth?.companySetting ? (
            <a
              href={`tel:${auth?.companySetting?.help_line}`}
              className="flex gap-1 items-center cursor-pointer"
            >
              <FaPhone />
              <span>{mounted ? auth?.companySetting?.help_line : ""}</span>
            </a>
          ) : null}

          {/* Address Dropdown */}
          {auth?.user !== null ? (
            <div className="flex ps-1 dark:bg-[#808080] items-center border border-neutral-700">
              <FaMapMarkerAlt className="" />
              <Select
                className="!bg-primary !text-white rounded-none underline cursor-pointer max-w-[15em]"
                value={
                  auth.currentFlow === "home"
                    ? auth.currentAddress?.add_id?.toString() ||
                      auth.currentAddress?.add_area?.toString() ||
                      "current-temp" // fallback when add_id is missing
                    : auth.currentAddress?.vicinity || "choose"
                }
                onChange={handleAddressChange}
              >
                {/* If user has saved addresses */}
                {auth.user?.add_address == 1 && (
                  <option value="choose">Choose Address</option>
                )}

                {/* If user has no saved address or currentAddress has no add_id, include current address as a fallback option */}
                {auth.currentAddress &&
                  !auth.currentAddress.add_id &&
                  auth.currentFlow === "home" && (
                    <option value="current-temp">
                      {auth.currentAddress.formatted_address ??
                        auth.currentAddress.add_detail ??
                        "Current Address"}
                    </option>
                  )}

                {/* Display saved addresses normally */}
                {auth.currentFlow === "home"
                  ? auth.address?.map((addr: any) => (
                      <option key={addr.add_id} value={addr.add_id?.toString()}>
                        {addr.formatted_address ?? addr.add_detail}
                      </option>
                    ))
                  : auth.mosqueData?.map((addr: any, index: number) => (
                      <option key={index} value={addr.vicinity}>
                        {addr.name}
                      </option>
                    ))}
              </Select>
            </div>
          ) : auth.user == null && auth?.currentAddress ? (
            <div className="flex gap-1 items-center">
              <FaMapMarkerAlt />
              <Link className="list-none underline" href={"/"}>
                {auth.currentAddress?.formatted_address ??
                  auth.currentAddress?.add_detail}
              </Link>
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-3 pl-5 z-10">
          <DarkModeToggle />
          <Language />
          <SearchIcon />
        </div>
      </div>
    </div>
  );
};

export default TopNav;
