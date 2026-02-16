'use client';

export const footerData = {
  description: "VAT Certificate",

  footerLinks: [
    {
      title: "Privacy and Refund Policy",
      links: [
        { href: "/faq", name: "FAQS" },
        { href: "/contact", name: "Contact" },
        { href: "/forgot-pass", name: "Forgot Password" },
        { href: "/login", name: "Login" },
        { href: "/signup", name: "Signup" },
      ],
    },
  ],
}; 

import React from "react";
import Image from "next/image";
import { useTranslation } from "@/hooks/useTranslation";

// import clerk from '@/assets/images/clerk.png'
import payment from "@/images/payment.png";

const Footer: React.FC = () => {
  const { t } = useTranslation();
  return (
      <div className="container hidden md:block bg-primary text-white">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-2 items-start">
            <div className="md:col-span-3 md:text-left space-y-1 ">
              <p className="text-sm md:text-meduim">{footerData.description}</p>
              {/* <p className="text-sm md:text-meduim">{t('choose location')}</p> */}
              <p className="text-sm md:text-meduim">CR NO: 1010650807</p>
            </div>
            <div className="md:col-span-6 flex flex-col text-center justify-center items-center space-y-2">
              <Image
                src={payment}
                alt="my-image"
                width={600}
                height={200}
                className="object-contain w-full max-w-[300px] md:max-w-[500px]"
              />
              <h2 className="text-sm md:text-medium font-medium">
                Copyrights Reserved To Berain Co. (Joint Stock company)
              </h2>
            </div>
            <div className="md:col-span-3 text-center md:text-left space-y-1 break-words ">
              {footerData.footerLinks.slice(0, 1).map((item: any) => (
                <div key={item.title}>
                  <h4 className="text-sm md:text-base font-medium">
                    {t(item.title)}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
  );
};

export default Footer;