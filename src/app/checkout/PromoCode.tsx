// src/components/shared/AddressCard.tsx
import React, { useState, useMemo } from "react";
import FormItem from "@/shared/FormItem";
import Input from "@/shared/Input/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/Card"; // Assuming you use shadcn/ui Card
import ButtonSecondary from "@/shared/Button/ButtonSecondary";
import { FaGift } from "react-icons/fa";
import { cn } from "@/utils/utils";
import Image from "next/image";
import reward from "@/assets/images/reward.png";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/rootReducer";

interface LoyaltyProgramCardProps {
  program: any;
  isSelected: boolean;
  selectedId: string;
  onSelect: (programId: string) => void;
}

const InternalLoyaltyProgramCard: React.FC<LoyaltyProgramCardProps> = ({
  program,
  isSelected,
  selectedId,
  onSelect,
}) => {
  const handleClick = () => {
    onSelect(program.id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={selectedId !== "" && selectedId !== program.id}
      className={cn(
        "flex flex-col items-center justify-center p-2 border rounded-xl cursor-pointer transition-all duration-200",
        "hover:border-primary hover:shadow-md", // Use primary color for hover/focus
        isSelected
          ? "border-primary ring-2 ring-primary bg-primary-50/50 disabled" // Apply selected styles
          : "border-gray-200 bg-white dark:bg-gray-800 dark:border-gray-700"
      )}
      aria-pressed={isSelected}
      aria-label={`Select ${program.name} Loyalty Program`}
    >
      <div className="relative w-24 h-16">
        <Image
          src={program.logo}
          alt={`${program.name} Logo`}
          // fill
          className="w-[96px] h-[64px] object-contain"
        />
      </div>
    </button>
  );
};

interface AddressCardProps {
  getPromoDiscount: void | any;
  promoCodeData: any;
  programs: any;
  onProgramChange?: void | any;
}

const PromoCode: React.FC<AddressCardProps> = ({
  getPromoDiscount,
  promoCodeData,
  programs,
  onProgramChange,
}) => {
  const [promoCode, setPromoCode] = useState("");
  const [selectedProgramId, setSelectedProgramId] = useState<string>("");

  const promotions = useSelector((state: RootState) => state.auth.promotions);
  const cartItems = useSelector((state: RootState) => state.cart.items || []);

  const promotionInfo = useMemo(() => {
    if (!promotions || !Array.isArray(promotions) || promotions.length === 0) {
      return { show: false, free_items: [], addOn: 0 };
    }

    // filter only "group" promotions
    const groupPromos = promotions.filter(
      (promo) => promo.promotion_type === "group"
    );

    for (const promo of groupPromos) {
      // Parse product IDs from JSON-like fields
      const productIds =
        promo.product_id || JSON.parse(promo.on_products || "[]") || [];

      // find cart items that match these IDs
      const matchingItems = cartItems.filter((item) =>
        productIds.includes(Number(item.id))
      );

      if (matchingItems.length === 0) continue;

      // sum total quantities of matched items
      const totalQty = matchingItems.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      );

      let addOn = 0;

      // Check range_limit first
      if (promo.range_limit && promo.range_limit.length > 0) {
        const matchedRange = promo.range_limit.find((range: any) => {
          const min = Number(range.min ?? 0);
          const max = Number(range.max ?? Infinity);
          return totalQty >= min && totalQty <= max;
        });

        if (matchedRange) {
          addOn = Number(matchedRange.add_on ?? 0);
        }
      } else if (totalQty >= Number(promo.min_quantity ?? 0)) {
        // fallback: check main min_quantity
        addOn = Number(promo.add_on ?? 0);
      }

      // ✅ Only show promotion if totalQty qualifies
      if (addOn > 0) {
        return {
          show: true,
          free_items: promo.foc_items || [],
          addOn,
        };
      }
    }

    // Default return
    return { show: false, free_items: [], addOn: 0 };
  }, [promotions, cartItems]);

  const selectedProgram = programs?.find(
    (p: any) => p.id === selectedProgramId
  );

  const handleSelectProgram = (programId: string) => {
    setSelectedProgramId(programId);
    if (onProgramChange) {
      onProgramChange(programId, promotionInfo);
    }
  };

  const handleChangeLoyaltyProgram = () => {
    setSelectedProgramId(""); // Deselect the current program
    if (onProgramChange) {
      onProgramChange(null);
    }
  };

  return (
    <Card className="rounded-lg py-5 dark:border bg-[hsl(var(--background))]">
      <CardContent className="space-y-4 ">
        {/* Address Display */}
        <div className="flex flex-col gap-4">
          <p className="font-bold text-lg">{"Select Your Reward"}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {programs
              ?.filter((program: any) => {
                // Only show Berain if a valid promotion exists
                if (program.id === "berain") return promotionInfo.show;
                return true; // show all others normally
              })
              .map((program: any) => (
                <InternalLoyaltyProgramCard
                  key={program.id}
                  program={program}
                  isSelected={selectedProgramId === program.id}
                  selectedId={selectedProgramId}
                  onSelect={handleSelectProgram}
                />
              ))}
          </div>

          {selectedProgramId == "berain" && promotionInfo.show ? (
            <>
              <div className="flex items-center justify-start p-2 w-[100%] bg-white dark:bg-gray-900 shadow-inner">
                {/* Promotion Image */}
                <div className="w-1/4">
                  <Image
                    src={reward} // Use the actual image source
                    alt="Promotion Item"
                    className="max-h-16 object-contain"
                  />
                </div>

                {/* Promotion Text */}
                {promotionInfo.show && promotionInfo.free_items?.length > 0 && (
                  <div className="w-3/4 text-primary font-semibold text-sm sm:text-base leading-snug">
                    {promotionInfo.free_items.map(
                      (item: any, index: number) => (
                        <p key={index}>
                          {promotionInfo.addOn} x {item.name_en}
                        </p>
                      )
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            ""
          )}

          {selectedProgramId == "promocode" ? (
            <>
              <span className="flex-1">
                <div className="relative w-[75%] mx-auto">
                  <FaGift className="absolute left-3 top-1/2 -translate-y-1/2 text-primary text-lg" />
                  <Input
                    rounded="rounded"
                    sizeClass="h-12 py-3 pl-10" // Add left padding so text doesn't overlap icon
                    className="w-full border-secondary border-2 border-dashed bg-transparent font-bold text-primary placeholder:text-primary focus:border-primary"
                    type="text"
                    onChange={(e) => {
                      setPromoCode(e.target.value);
                    }}
                    value={promoCode}
                    placeholder="Enter promo code"
                  />
                </div>
              </span>

              <ButtonSecondary
                onClick={() => {
                  getPromoDiscount(promoCode);
                }}
                sizeClass="py-2 font-bbold"
                className=" text-secondary bg-[linear-gradient(108.65deg,_#f1f8f7_0%,_#c5e2e1_100%)] hover:bg-[linear-gradient(100.65deg,_#f1f8f7_30%,_#c5e2e1_100%)] w-[50%] mx-auto"
              >
                Apply
              </ButtonSecondary>
              <span className="text-center text-neutral-500 font-semibold mt-3">
                {promoCodeData?.rows?.message_en || promoCodeData?.Message}
              </span>
            </>
          ) : (
            ""
          )}
        </div>

        {selectedProgram && ( // Only show button if a program is selected
          <div className="text-center">
            <button
              type="button"
              onClick={handleChangeLoyaltyProgram}
              className="px-6 py-2 border border-gray-300 rounded-md font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-600"
            >
              Change Reward Program
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PromoCode;
