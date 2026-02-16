import "@/styles/global.css";
import ThemeProviderWrapper from "@/providers/ThemeProviderWrapper";
import ReduxProvider from "@/redux/providers/ReduxProvider";
import type { Metadata } from "next";
import React, { Suspense } from "react";
import Header from "@/components/Header/Header";
import Footer from "@/shared/Footer/Footer";
import RouteProgress from "./loading";
import AuthGuard from "@/components/AuthGuard";
import { ToastProvider } from "@/hooks/use-toast";
import MobileBottomNav from "@/components/MobileBottomNav";
import RecaptchaProvider from "@/components/RecaptchaProvider";

// 🔥 Import server-side API
import API from "@/axios/api";

export const metadata: Metadata = {
  title: "Berain - The brand you can rely on",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

// 🔥 MAKE ROOTLAYOUT ASYNC FOR SERVER CALL
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 🔥 Server-side company setting call (before UI loads)
  let companySetting = null;
  try {
    const today = new Date().toISOString().split("T")[0];

    // you MUST create this endpoint: API.companysettingServer
    const res = await API.companysetting({
      location_date: today,
      user_id: null,
    });

    companySetting = res?.data?.rows || null;
  } catch (error) {
    console.error("❌ Server-side company setting failed:", error);
  }

  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className="flex flex-col min-h-screen">
        {/* 🔥 pass to ReduxProvider */}
        <ReduxProvider serverCompanySetting={companySetting}>
          <ToastProvider>
            <RouteProgress />
            <ThemeProviderWrapper>
              <AuthGuard>
                <Header />
                <main className="flex-grow pb-16 md:pb-0">
                  <Suspense fallback={<RouteProgress />}>
                    <RecaptchaProvider siteKey={companySetting?.google_captcha_site_key}>{children}</RecaptchaProvider>
                  </Suspense>
                </main>
                <Footer />
                <MobileBottomNav />
              </AuthGuard>
            </ThemeProviderWrapper>
          </ToastProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}