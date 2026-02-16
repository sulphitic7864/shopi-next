"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LikeButton from "@/components/LikeButton";
import { shoes } from "@/data/content";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import ButtonSecondary from "@/shared/Button/ButtonSecondary";
import Input from "@/shared/Input/Input";
import InputNumber from "@/shared/InputNumber/InputNumber";
import Berain from "@/assets/images/berain.png";
import reward from "@/assets/images/reward.png";
import checkoutPromo from "@/assets/images/checkoutPromo.jpg";
import Qitaf from "@/assets/images/qitaf_Logo.png";
import alfursan from "@/assets/images/alfursan-airline-logo.png";
import alrajhi from "@/assets/images/al_rajhi_bank.png";
import ItemsCard from "./ItemsCard";
import RecommendedItemCard from "./RecommendedItemCard";
import ContactInfo from "./ContactInfo";
import PaymentMethod from "./PaymentMethod";
import Loader from "@/components/Loader";
import AddressCard from "./AddressCard";
import DeliveryTime from "./DeliveryTime";
import PromoCode from "./PromoCode";
import LoyaltyProgram from "./LoyaltyProgram";
import RedeemedPoint from "./RedeemedPoint";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/rootReducer";
import API from "@/axios/api";
import { useToast } from "@/hooks/use-toast";
import { clearCart, addToCart } from "@/redux/features/cartSlice";
import { useDispatch } from "react-redux";
import SaudiRiyal from "@/assets/Saudi_Riyal.svg";

const RewardPrograms: any[] = [
  {
    id: "berain",
    name: "Berain",
    logo: reward, // Replace with actual path to Berain logo
    points: 18.12, // Example points for Berain
  },
  {
    id: "promocode",
    name: "checkoutPromo",
    logo: checkoutPromo, // Replace with actual path to Qitaf logo
    points: 0,
  },
  // {
  //   id: "saudia",
  //   name: "Saudia Al Fursan",
  //   logo: checkoutPromo, // Replace with actual path to Saudia Al Fursan logo
  //   points: 0,
  // },
];

const mockLoyaltyPrograms: any[] = [
  {
    id: "berain",
    name: "Berain",
    logo: Berain, // Replace with actual path to Berain logo
    points: 18.12, // Example points for Berain
  },
  {
    id: "qitaf",
    name: "Qitaf by stc",
    logo: Qitaf, // Replace with actual path to Qitaf logo
    points: 0,
  },
  {
    id: "saudia",
    name: "Saudia Al Fursan",
    logo: alfursan, // Replace with actual path to Saudia Al Fursan logo
    points: 0,
  },
];

const promocode = {
  is_promo_valid: "1",
  discount_level: "order",
  message_en: "",
  message_ar: "",
  value: "25",
  type: "fixed",
  allowed_products: [],
  after_vat: "0",
  cart_id: "999",
};

const CheckoutPage = () => {
  const [parmData, setParmData] = useState<any>(null);
  const [promoCode, setPromoCode] = useState<any>("");
  const [promoCodeData, setPromoCodeData] = useState<any>(promocode);
  const [recipientPhone, setRecipientPhone] = useState("");
  const [checkoutId, setCheckoutId] = useState<any>(null);
  const [PromotionInfo, setPromotionInfo] = useState<any>([]);
  const [useWallet, setUseWallet] = useState(false);
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] =
    useState<any>("");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<any>({
    totalQuantity: 0,
    promoCodeDiscount: 0,
    totalValueBeforeVat: 0,
    vatAmount: 0,
    totalAmount: 0,
    totalPayable: 0,
  });
  const [deliveryTime, setDeliveryTime] = useState<any>({
    selectedDay: "",
    selectedSlot: "",
  });

  const { toast } = useToast();
  const dispatch = useDispatch();
  const router = useRouter();

  const items = useSelector((state: RootState) => state.cart?.items);
  const companySetting = useSelector(
    (state: RootState) => state.auth.companySetting
  );
  const user = useSelector((state: RootState) => state.auth.user);
  const currentAddress = useSelector(
    (state: RootState) => state.auth.currentAddress
  );
  const cart = useSelector((state: RootState) => state);
  const walletAmount = parmData?.client_wallet_balance || 0;

  useEffect(() => {
  if (items && items.length > 0) {
    const totalQuantity = items.reduce(
      (total: number, item: any) => total + (item.quantity || 1),
      0
    );

    const totalValueBeforeVat = items.reduce(
      (total: number, item: any) =>
        total + (item.quantity * parseFloat(item.price) || 0),
      0
    );

    const vatPercentage = Number(companySetting?.vat) || 0;
    const vatAmount = totalValueBeforeVat * (vatPercentage / 100);
    const totalAmount = totalValueBeforeVat + vatAmount;

    // -----------------------------
    // 🔥 PROMO CODE CALCULATION
    // -----------------------------
    let promoCodeDiscount = 0;

    if (promoCodeData?.is_promo_valid === "1") {
      const promoValue = parseFloat(promoCodeData.value || "0");

      // Determine the base price (before VAT or after VAT)
      const baseAmount =
        promoCodeData.after_vat == "1" ? totalAmount : totalValueBeforeVat;

      if (promoCodeData.type === "percentage") {
        promoCodeDiscount = (baseAmount * promoValue) / 100;
      } else {
        promoCodeDiscount = promoValue; // fixed amount
      }
    }

    // Ensure discount never exceeds total
    promoCodeDiscount = Math.min(promoCodeDiscount, totalAmount);

    // -----------------------------
    // 💰 WALLET CALCULATION
    // -----------------------------
    const totalAfterPromo = totalAmount - promoCodeDiscount;

    const walletUsed = useWallet
      ? Math.min(walletAmount, totalAfterPromo)
      : 0;

    const totalPayable = totalAfterPromo - walletUsed;

    setSummary({
      totalQuantity,
      totalValueBeforeVat,
      vatAmount,
      totalAmount,
      promoCodeDiscount,
      walletUsed,
      totalPayable,
    });
  } else {
    // Reset summary
    setSummary({
      totalQuantity: 0,
      totalValueBeforeVat: 0,
      vatAmount: 0,
      totalAmount: 0,
      promoCodeDiscount: 0,
      walletUsed: 0,
      totalPayable: 0,
    });
  }
}, [items, walletAmount, useWallet, promoCodeData]);


  useEffect(() => {
    GetCartParams();
  }, []);

  const GetCartParams = async () => {
    setLoading(true);
    try {
      const payload = {
        add_type: currentAddress?.add_type,
        address_id: currentAddress?.add_id ?? currentAddress?.route_id,
        area_id: currentAddress?.area_id ?? currentAddress?.add_area,
        cart: items.map((item: any) => ({
          count: item?.quantity,
          dish_id: item?.id,
          price: item?.price,
        })),
        client_id: user?.user_id ?? "",
        fcmToken:
          "cH3ap5mURZW9bA4uzlZg4f:APA91bFHlMC8JbbnC5dUaNrsbYu2JzjqZFS0vb3OnvE1ChuhOoP68AQI90PZDNWk5FavHfVZYfF0Sdpj0Po2tYdcT_kTB3IQb3x2CZWgFH619CwdWCrNGaw",
      };

      const response = await API.getCartParameters(payload);
      console.log("Cart Params Response:", response.data);
      if (response.data.Code == 200) {
        setParmData(response.data);
        toast({
          title: "Success!",
          description: response.data?.Message || "Fetch cart parameters.",
          variant: "success",
          isOutline: true,
        });
      } else {
        toast({
          title: "Info!",
          description:
            response.data?.Message || "Unable to fetch cart parameters.",
          variant: "default",
          isOutline: true,
        });
      }
    } catch (error: any) {
      console.error("Cart Params Error:", error);
      toast({
        title: "Info!",
        description: error?.Message || "Unable to process request.",
        variant: "destructive",
        isOutline: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const getPromoDiscount = async (code: any) => {
    if (code == "") {
      toast({
        title: "Error!",
        description: `Please provide promocode.`,
        variant: "destructive",
      });
      return;
    }

    setPromoCode(code);
    setLoading(true);
    try {
      const data = {
        add_type: currentAddress?.add_type,
        client_id: user?.user_id,
        city_id: currentAddress?.city_id,
        promo_code: code,
        cart: items.map((item: any) => ({
          count: item?.quantity,
          dish_id: item?.id,
          price: item?.price,
        })),
        coupons: "0",
        mobile: user?.mobile,
        area_id: currentAddress?.area_id,
        order_value: summary?.totalPayable,
        country_id: currentAddress?.country_id || currentAddress?.add_country,
      };

      const response = await API.getPromoDiscount(data);
      console.log("PromoCode Response:", response.data);
      if (response.data.Code == 200) {
        toast({
          title: "Congragulation!",
          description: `You've got ${response.data?.rows?.value} ${response.data?.rows?.type == "percentage" ? "%" : ""}.`,
          variant: "success",
          isOutline: true,
        });
        setPromoCodeData(response.data?.rows);
      } else {
        toast({
          title: "Info!",
          description: response.data?.Message || "Unable to proccess request.",
          variant: "default",
          isOutline: true,
        });
      }
    } catch (error: any) {
      toast({
        title: "Info!",
        description: error?.message_en || "Error while proccessing request.",
        variant: "default",
        isOutline: true,
      });
      console.error("Cart Params Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItemToCart = (item: any) => {
    // Dispatch action to add item to cart
    dispatch(addToCart(item));

    // Show success feedback
    toast({
      title: "Item Added!",
      description: `${item?.name_en} has been added to your cart`,
      variant: "success",
      isOutline: true,
    });

    // Optional: Refresh cart parameters to update totals
    GetCartParams();
  };

  const handleSelectTime = (selectedDay: any, selectedSlot: any) => {
    console.log("Selected Day:", selectedDay);
    console.log("Selected Slot:", selectedSlot);
    setDeliveryTime({
      selectedDay,
      selectedSlot,
    });
  };

  const handleSelectPaymentMethod = async (method: any) => {
    if (method?.id == 1) {
      setSelectedPaymentMethodId(method);
      return;
    }

    setSelectedPaymentMethodId(method);
    try {
      const payload = {
        amount: summary?.totalPayable,
        country_id: currentAddress?.add_country,
        customer_id: user?.user_id,
        temp_order: {
          add_foc_items: false,
          add_gift_items: false,
          addressData: {
            add_area: currentAddress?.area_id,
            add_block: currentAddress?.add_block,
            add_detail: currentAddress?.add_detail,
            add_floor: currentAddress?.add_floor,
            add_latitude: currentAddress?.add_latitude ?? "",
            add_longitude: currentAddress?.add_longitude ?? "",
            add_name: currentAddress?.add_name,
            add_street_name: currentAddress?.add_street_name,
            add_type: currentAddress?.add_type,
            address_id: currentAddress?.add_id,
            ord_address_id: "271",
          },
          amount: summary?.totalPayable,
          amount_vat: companySetting?.vat,
          cart: items.map((item: any) => ({
            count: item?.quantity,
            dish_id: item?.id,
            price: item?.price,
          })),
          checkout_time: new Date().toLocaleString(),
          coupons: "0",
          cvv: "",
          foc_items: [],
          include_wallet: useWallet == true ? 1 : 0,
          loyalty_foc_items: [],
          loyalty_gift_items: [],
          order_note: "",
          payment_type: method?.id,
          prefered_date: deliveryTime?.selectedDay?.days,
          prefered_time: deliveryTime?.selectedSlot?.en,
          previous_order_id: "",
          price_without_vat: summary?.totalValueBeforeVat,
          promocode: promoCode,
          promotion_discount_id: "",
          promotion_discount_value: "",
          receiver_no: "",
          recurring: "0",
          stc_otp: "0",
          transaction_id: "",
          user_id: user?.user_id,
          water_drops_foc: "0",
          water_drops_qty: "0",
        },
      };

      const response = await API.paymentCallback(payload);
      console.log("paymentCallback Response:", response.data);
      setCheckoutId(response.data?.checkout_id);
    } catch (error) {
      console.error("paymentCallback Error:", error);
    }
  };

  const handleSaveOrderNew = async () => {
    console.log("currentAddress", currentAddress);

    if (deliveryTime?.selectedDay == "" || deliveryTime?.selectedSlot == "") {
      toast({
        title: "Error!",
        description: `Please select delivery time.`,
        variant: "destructive",
      });
      return;
    }

    try {
      const payload = {
        add_foc_items: false,
        add_gift_items: false,
        addressData: {
          add_area: currentAddress?.area_id || currentAddress?.add_area,
          add_block: currentAddress?.add_block ?? "",
          add_detail:
            currentAddress?.formatted_address || currentAddress?.add_detail,
          add_floor: currentAddress?.add_floor ?? "",
          add_latitude: currentAddress?.add_latitude,
          add_longitude: currentAddress?.add_longitude,
          add_name:
            currentAddress?.add_name || currentAddress?.formatted_address,
          add_street_name: currentAddress?.add_street_name ?? "",
          add_type: currentAddress?.add_type,
          address_id: currentAddress?.add_id,
          ord_address_id: "",
          route_id: currentAddress?.route_id,
        },
        amount: summary?.totalPayable,
        amount_vat: companySetting?.vat,
        cart: items.map((item: any) => ({
          count: item?.quantity,
          dish_id: item?.id,
          price: item?.price,
        })),
        checkout_time: new Date().toLocaleString(),
        coupons: "0",
        cvv: "",
        foc_items: PromotionInfo,
        include_wallet: useWallet == true ? 1 : 0,
        loyalty_foc_items: [],
        loyalty_gift_items: [],
        order_note: "",
        payment_type: selectedPaymentMethodId?.id,
        prefered_date: deliveryTime?.selectedDay?.days,
        prefered_time: deliveryTime?.selectedSlot?.en,
        previous_order_id: "",
        price_without_vat: summary?.totalValueBeforeVat,
        promocode: promoCode,
        promotion_discount_id: "",
        promotion_discount_value: "",
        receiver_no: "",
        recurring: "0",
        stc_otp: "0",
        transaction_id: "",
        user_id: user?.user_id,
        water_drops_foc: "0",
        water_drops_qty: "0",
      };
      setLoading(true);
      const response = await API.saveOrder(payload);
      console.log("saveOrder Response:", response.data);
      if (response.data.Code == 200) {
        toast({
          title: "Success!",
          description: response.data?.message || "Order placed successfully.",
          variant: "success",
          isOutline: true,
        });
        router.push(`/order-details/${response?.data?.order_id}`);
        dispatch(clearCart());
      } else {
        toast({
          title: "Info!",
          description:
            response.data?.Message_en ||
            response.data?.message ||
            "Unable to place order.",
          variant: "default",
          isOutline: true,
        });
      }
    } catch (error) {
      console.error("saveOrder Error:", error);
      toast({
        title: "Error!",
        description: "Failed to place order.",
        variant: "error",
        isOutline: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const recipientPhoneHandler = (phone: any) => {
    setRecipientPhone(phone);
  };

  const handleChangeProgram = (code: any, focDetail: any) => {
    console.log("code", code, "focDetail", focDetail);
    const foc_items =
      focDetail &&
      focDetail?.free_items.map((item: any) => ({
        id: item.id,
        quantity: focDetail?.addOn,
      }));
    setPromotionInfo(foc_items);
  };

  const handleAddLoyalityProgram = (code: any) => {
    console.log("code", code);
  };

  const handleWalletToggle = (useWallet: boolean) => {
    console.log("Use Wallet:", useWallet);
    setUseWallet(useWallet);
    // Update your form state or apply wallet discount
  };

  return (
    <>
      {loading && <Loader loading={loading} />}
      <div className="nc-CheckoutPage">
        <main className="container py-16 lg:pb-28 lg:pt-20 ">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12  rounded-lg space-y-8 h-fit md:col-span-6">
              <div className="bg-[hsl(var(--background))] rounded-lg shadow dark:border">
                {items?.map((item) => <ItemsCard key={item.id} {...item} />)}

                <div className="w-full text-center ">
                  <ButtonPrimary
                    href={"/products"}
                    className="my-8 items-center text-center shadow-none text-secondary text-underline"
                  >
                    Add More Items
                  </ButtonPrimary>
                </div>
              </div>

              {parmData?.similer_products?.length >= 0 ? (
                <div className="p-3 col-span-12 h-full bg-[hsl(var(--background))] rounded-lg shadow md:col-span-6 dark:border">
                  <div className="m-2">
                    <h3 className="font-bold text-lg">Recommended Products</h3>
                  </div>
                  <div className="flex overflow-x-scroll first:ms-0">
                    {parmData?.similer_products.map((item: any) => (
                      <RecommendedItemCard
                        key={item.slug}
                        item={item}
                        onAddItem={handleAddItemToCart}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                ""
              )}

              <div className="">
                <AddressCard
                  address={currentAddress}
                  addressType="home"
                  recipientPhone={recipientPhone}
                  countryCode="+966"
                  setRecipientPhone={recipientPhoneHandler}
                />
              </div>

              <div className="">
                <DeliveryTime
                  time={parmData?.delivery_slots || []}
                  onSelectTime={handleSelectTime}
                />
              </div>
            </div>

            <div className="col-span-12 md:col-span-6 space-y-8">
              <PromoCode
                getPromoDiscount={getPromoDiscount}
                promoCodeData={promoCodeData}
                programs={RewardPrograms}
                onProgramChange={handleChangeProgram}
              />
              {parmData?.loyalty_foc_items?.length >= 1 ? (
                <LoyaltyProgram
                  programs={mockLoyaltyPrograms}
                  onProgramChange={handleAddLoyalityProgram}
                />
              ) : (
                ""
              )}

              {parmData?.is_loyalty_program_enabled == 1 ? (
                <RedeemedPoint
                  programs={mockLoyaltyPrograms}
                  onProgramChange={handleAddLoyalityProgram}
                />
              ) : (
                ""
              )}

              <div className="space-y-8 bg-[hsl(var(--background))] rounded-lg shadow p-6 dark:border">
                <div id="PaymentMethod" className="scroll-mt-24">
                  <PaymentMethod
                    paymentMethods={parmData?.payment_methods}
                    walletBalance={parmData?.client_wallet_balance || 0}
                    onSelectPaymentMethod={handleSelectPaymentMethod}
                    onToggleWallet={handleWalletToggle}
                    checkoutId={checkoutId}
                    // initialSelectedMethodId="visa" // Optional: pre-select a method
                    // initialUseWallet={true} // Optional: pre-check wallet
                  />
                </div>

                {/* Order Summary */}
                {user?.hide_price == 0 ? (
                  <div className="my-10">
                    <h3 className="text-base font-bold text-neutral-700 mb-4">
                      Order Summary
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium text-neutral-500">
                          Total Cart Value Before VAT
                        </span>
                        <span className="font-medium text-neutral-500">
                          <img
                            src={SaudiRiyal.src || SaudiRiyal}
                            alt="Saudi Riyal"
                            className="inline-block w-3 h-3 align-middle"
                          />
                          {summary?.totalValueBeforeVat?.toFixed(2)}
                        </span>
                      </div>
                      {promoCodeData?.after_vat == 0 ? (
                        <>
                          <div className="flex justify-between">
                            <span className="font-medium text-neutral-500">
                              Dicount by Promo Code
                            </span>
                            <span className="font-medium text-neutral-500">
                              {"-"}
                              <img
                                src={SaudiRiyal.src || SaudiRiyal}
                                alt="Saudi Riyal"
                                className="inline-block w-3 h-3 align-middle"
                              />
                              {summary?.promoCodeDiscount?.toFixed(2)}
                            </span>
                          </div>
                        </>
                      ) : (
                        ""
                      )}
                      <div className="flex justify-between">
                        <span className="font-medium text-neutral-500">
                          VAT {companySetting?.vat}%
                        </span>
                        <span className="font-medium text-neutral-500">
                          {"+"}
                          <img
                            src={SaudiRiyal.src || SaudiRiyal}
                            alt="Saudi Riyal"
                            className="inline-block w-3 h-3 align-middle"
                          />
                          {summary.vatAmount?.toFixed(2)}
                        </span>
                      </div>

                      {promoCodeData?.after_vat == 1 ? (
                        <>
                          <div className="flex justify-between">
                            <span className="font-medium text-neutral-500">
                              Dicount by Promo Code
                            </span>
                            <span className="font-medium text-neutral-500">
                              {"-"}
                              <img
                                src={SaudiRiyal.src || SaudiRiyal}
                                alt="Saudi Riyal"
                                className="inline-block w-3 h-3 align-middle"
                              />
                              {summary?.promoCodeDiscount?.toFixed(2)}
                            </span>
                          </div>
                        </>
                      ) : (
                        ""
                      )}

                      <hr className="border-neutral-300" />
                      <div className="flex justify-between">
                        <span className="font-medium text-neutral-500">
                          Total Amount
                        </span>
                        <span className="font-medium text-neutral-500">
                          <img
                            src={SaudiRiyal.src || SaudiRiyal}
                            alt="Saudi Riyal"
                            className="inline-block w-3 h-3 align-middle"
                          />
                          {summary.totalAmount?.toFixed(2)}
                        </span>
                      </div>

                      {useWallet && (
                        <div className="flex justify-between">
                          <span className="font-medium text-neutral-500">
                            Wallet amount
                          </span>
                          <span className="font-medium text-neutral-500">
                            <img
                              src={SaudiRiyal.src || SaudiRiyal}
                              alt="Saudi Riyal"
                              className="inline-block w-3 h-3 align-middle"
                            />
                            {summary?.walletUsed.toFixed(2)}
                          </span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span className="font-medium text-neutral-500">
                          Total Payable Amount
                        </span>
                        <span className="font-medium text-neutral-500">
                          <img
                            src={SaudiRiyal.src || SaudiRiyal}
                            alt="Saudi Riyal"
                            className="inline-block w-3 h-3 align-middle"
                          />
                          {summary.totalPayable?.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}
                {selectedPaymentMethodId?.id == 1 ? (
                  <div className="text-center w-full">
                    <ButtonSecondary
                      onClick={handleSaveOrderNew}
                      sizeClass="py-2 px-5 my-5"
                      className="items-center bg-secondary hover:bg-secondary/80 text-white"
                    >
                      Place Order
                    </ButtonSecondary>
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default CheckoutPage;
