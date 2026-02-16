"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { cn } from "@/utils/utils";
import Checkbox from "@/shared/Checkbox/Checkbox";
import Radio from "@/shared/Radio/Radio";

import stcPayLogo from "@/assets/images/stc.png";
import madaLogo from "@/assets/images/mada.png";
import visaLogo from "@/assets/images/visa.png";
import mastercardLogo from "@/assets/images/master.png";
import cashOnDeliveryLogo from "@/assets/images/cod.png";
import walletLogo from "@/assets/images/wallet.png";
import SaudiRiyal from "@/assets/Saudi_Riyal.svg";

const logoMap: Record<string, any> = {
  "13": madaLogo,
  "12": visaLogo,
  "1": cashOnDeliveryLogo,
  "19": mastercardLogo,
  "14": stcPayLogo,
  "4": walletLogo,
};

const hyperpayMethods: Record<string, string> = {
  "12": "VISA",
  "13": "MADA",
  "19": "MASTER",
  "14": "STC_PAY",
};

interface PaymentMethodType {
  id: string;
  title_en: string;
  title_ar: string;
  status: string;
}

interface PaymentMethodSelectorProps {
  paymentMethods: PaymentMethodType[];
  walletBalance?: number;
  onSelectPaymentMethod?: (method: PaymentMethodType) => void;
  onToggleWallet?: (useWallet: boolean) => void;
  checkoutId?: string | null;
}

const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  paymentMethods,
  walletBalance,
  onSelectPaymentMethod,
  onToggleWallet,
  checkoutId,
}) => {
  // ✅ Default to "Cash on Delivery" (id = 1)
  const [selectedMethodId, setSelectedMethodId] = useState<string>("1");
  const [useWallet, setUseWallet] = useState(false);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const formContainerRef = useRef<HTMLDivElement>(null);

  // ✅ Notify parent once on mount for default COD
  useEffect(() => {
    const codMethod = paymentMethods?.find((m) => m.id === "1");
    if (codMethod && onSelectPaymentMethod) {
      onSelectPaymentMethod(codMethod);
    }
  }, [paymentMethods, onSelectPaymentMethod]);

  // ✅ Only run when checkoutId changes (not every method click)
  useEffect(() => {
    if (!checkoutId || !formContainerRef.current) return;
    setIsFormLoading(true);

    formContainerRef.current.innerHTML = "";

    const form = document.createElement("form");
    form.action = "/api/hyperpay/result";
    form.className = "paymentWidgets w-full items-center";
    form.setAttribute(
      "data-brands",
      (selectedMethodId && hyperpayMethods[selectedMethodId]) || "VISA"
    );

    formContainerRef.current.appendChild(form);

    const script = document.createElement("script");
    script.src = `https://test.oppwa.com/v1/paymentWidgets.js?checkoutId=${checkoutId}`;
    script.async = true;
    script.onload = () => setIsFormLoading(false);

    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [checkoutId]); // 🔥 removed selectedMethodId dependency

  const handleMethodSelect = (method: PaymentMethodType) => {
    if (selectedMethodId === method.id) return; // prevent duplicate calls
    setSelectedMethodId(method.id);
    onSelectPaymentMethod?.(method);
  };

  const handleWalletToggle = (checked: boolean) => {
    setUseWallet(checked);
    onToggleWallet?.(checked);
  };

  return (
    <div>
      {/* Wallet Section */}
      {walletBalance && walletBalance > 0 ? (
        <div className="flex items-center justify-between pb-4 mb-6">
          {" "}
          <div className="flex items-center space-x-2">
            {" "}
            <Checkbox
              name="use-wallet"
              defaultChecked={useWallet}
              onChange={handleWalletToggle}
            />{" "}
            <label
              htmlFor="use-wallet"
              className="text-base font-bold text-neutral-500 leading-none"
            >
              {" "}
              Use Wallet{" "}
            </label>{" "}
          </div>{" "}
          <span className="font-bold text-lg">
            {" "}
            <img
              src={SaudiRiyal.src || SaudiRiyal}
              alt="Saudi Riyal"
              className="inline-block w-3 h-3 align-middle"
            />{" "}
            {walletBalance.toFixed(2)}{" "}
          </span>{" "}
        </div>
      ) : null}

      {/* Payment Methods */}
      <h3 className="text-base font-bold text-neutral-500 mb-4">
        Select Payment Method
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {paymentMethods
          ?.filter((method) => method.id !== "4") // ✅ hide Wallet
          .map((method) => {
            const logoSrc = logoMap[method.id];
            return (
              <div
                key={method.id}
                className={cn(
                  "relative flex items-center justify-center p-1 border rounded-lg cursor-pointer transition-all duration-200 min-h-[70px]",
                  "hover:border-primary hover:shadow-sm",
                  selectedMethodId === method.id
                    ? "border-primary ring-1 ring-primary bg-primary-50/50"
                    : "border-gray-200 bg-white"
                )}
                onClick={() => handleMethodSelect(method)}
              >
                <Radio
                  id={`method-${method.id}`}
                  name="payment-method-group"
                  sizeClassName="p-0"
                  checked={selectedMethodId == method.id}
                  className="ps-4 z-10"
                />
                <label
                  htmlFor={`method-${method.id}`}
                  className="flex flex-col items-center justify-center w-full h-full cursor-pointer p-2"
                >
                  <div className="relative w-20 h-10">
                    <Image
                      src={logoSrc}
                      alt={method.title_en}
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                </label>
              </div>
            );
          })}
      </div>

      {/* ✅ HyperPay Form */}
      {checkoutId && selectedMethodId !== "1" && (
        <div className="my-8 min-h-[150px] flex items-center pt-6 justify-center border rounded-lg">
          {isFormLoading ? (
            <div className="text-center text-gray-500 w-full">
              <span>Loading Form...</span>
            </div>
          ) : (
            <div ref={formContainerRef} className="w-full" />
          )}
        </div>
      )}
    </div>
  );
};

export default PaymentMethodSelector;
