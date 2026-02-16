"use client";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/rootReducer";

export default function RecaptchaProvider({
  children,
  siteKey: serverSiteKey,
}: {
  children: React.ReactNode;
  siteKey?: string | null;
}) {
  // redux hydrated value
  const reduxSiteKey = useSelector(
    (state: RootState) => state.auth.companySetting?.google_captcha_site_key
  );

  // final key (server → redux → nothing)
  const finalSiteKey = serverSiteKey || reduxSiteKey || null;

  if (!finalSiteKey) {
    console.warn("⚠ reCAPTCHA site key not available yet");
    return <>{children}</>;
  }

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={finalSiteKey}
      scriptProps={{ async: true, defer: true }}
    >
      {children}
    </GoogleReCaptchaProvider>
  );
}
