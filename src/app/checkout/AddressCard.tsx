// src/components/shared/AddressCard.tsx
import React from "react";
import Input from '@/shared/Input/Input';
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/Card"; // Assuming you use shadcn/ui Card
import { Badge } from "@/shared/Badge"; // For the 'home' badge
import { formatPhoneNumber } from "@/utils/utils"; // Assuming you have this utility


interface AddressCardProps {
  address: any;
  addressType?: "home" | "work" | "other" | string; // Optional: for the badge (e.g., 'home')
  recipientPhone?: string; // Optional: phone number
  countryCode?: string; // Optional: e.g., '+966'
  setRecipientPhone?: any; // Optional: e.g., '+966'
}

const AddressCard: React.FC<AddressCardProps> = ({
  address,
  addressType,
  recipientPhone,
  countryCode = "+966", // Default to +966 as per image
  setRecipientPhone,
}) => {
  return (
    <Card className=" dark:border rounded-lg bg-[hsl(var(--background))]">
      <CardHeader>
        <CardTitle className="font-headline text-xl flex items-center">
          Address
          {address?.add_type_en && (
            <Badge className="ml-3 bg-[#E9E4E9] text-primary rounded text-sm font-normal hover:bg-gray">
              {address?.add_type_en || addressType}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Address Display */}
        <div>
          <p className="font-medium text-neutral-500 text-lg">{address?.add_detail}</p>
        </div>

        {/* Recipient Phone (Optional) */}
          <div>
            <p className="text-sm text-muted-foreground mb-1">
              Recipient phone (Optional)
            </p>
            {/* Combined country code and phone number into one visual block */}
            <div className="flex font-medium text-sm bg-gray-100 dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700 overflow-hidden">
              <span className="px-3 my-auto align-middle border-gray-200 dark:border-gray-700">
                {countryCode}
              </span>
              <span className="flex-1">
                  <Input
                    rounded="rounded-none"
                    sizeClass="h-12 py-3"
                    className="border-neutral-300 bg-transparent placeholder:text-neutral-500 focus:border-primary"
                    defaultValue="+808 xxx"
                    type="tel"
                    value={formatPhoneNumber(recipientPhone)}
                    onInput={(e) => setRecipientPhone((e.target as HTMLInputElement).value)}
                    placeholder="580637124"
                  />
              </span>
            </div>
          </div>
      </CardContent>
    </Card>
  );
};

export default AddressCard;
