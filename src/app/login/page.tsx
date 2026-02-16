"use client";

import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import ButtonSecondary from "@/shared/Button/ButtonSecondary";
import Input from "@/shared/Input/Input";
import FormItem from "@/shared/FormItem";
import { useDispatch } from "react-redux";
import { LoginRegister, sendOtp, verifyOtp } from "@/redux/features/authSlice";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import API from "@/axios/api";
import Loader from "@/components/Loader";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

const PageLogin = () => {
  const [isCorporateLogin, setIsCorporateLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showOtpForm, setShowOtpForm] = useState(false); // New state for OTP form visibility
  const [phoneNumber, setPhoneNumber] = useState(""); // New state to store phone number
  const [username, setUsername] = useState("");
  const [usernameForget, setUsernameForget] = useState("");
  const [otpForget, setOtpForget] = useState("");
  const [passwordForget, setPasswordForget] = useState("");
  const [password, setPassword] = useState("");
  const [displayScreen, setDisplayScreen] = useState("username");
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]); // New state for OTP digits
  const [errorMessage, setErrorMessage] = useState<string | null>(null); // New state for error messages

  const dispatch = useDispatch<any>();
  const router = useRouter();
  const cart = useSelector((state: RootState) => state.cart);
  const auth = useSelector((state: RootState) => state.auth);
  // const { loading, error } = useSelector((state: any) => state.auth);

  // Refs for OTP input fields to manage focus
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { toast } = useToast();
  const { executeRecaptcha } = useGoogleReCaptcha();

  // Phone submit without reCaptcha:
  const handleLoginOld = () => {
    console.log("handleLogin called", username, password);
    if (!isCorporateLogin) {
      if (!phoneNumber) {
        setErrorMessage("Please enter your phone number");
        toast({
          title: "Error!",
          description: errorMessage || "Please fill all required fields.",
          variant: "error",
        });
        return;
      }
      setLoading(true);
      dispatch(sendOtp({ mobile: phoneNumber })) // your api expects mobile only
        .unwrap()
        .then(() => {
          setShowOtpForm(true);
          setLoading(false);
        });
    } else {
      if (!username || !password) {
        setErrorMessage(
          `Please enter your ${!username ? "username" : "password"}`
        );
        toast({
          title: "Error!",
          description: errorMessage || "Please fill all required fields.",
          variant: "error",
        });
        return;
      }
      setLoading(true);
      dispatch(LoginRegister({ user_name: username, password: password }))
        .unwrap()
        .then((res: any) => {
          console.log("res LoginRegister", res);
          toast({
            title: "Success!",
            description: res?.Message || "Logged in successfully!",
            variant: "success",
          });
          // redirect to dashboard or home page
          if (res.Code == 200) {
            if (cart?.items?.length && auth.user.currentAddress !== null) {
              router.push("/checkout");
            } else {
              if (res?.user?.user_type == "corporate") {
                router.push("/products");
              } else {
                router.push("/");
              }
            }
            setLoading(false);
          } else {
            setLoading(false);
            toast({
              title: "Error!",
              description: res?.Message || "Login failed!",
              variant: "error",
            });
          }
        });
    }
  };

  const handleLogin = async () => {
    if (!executeRecaptcha) {
      toast({
        title: "Error!",
        description: "reCAPTCHA not ready yet.",
        variant: "error",
      });
      return;
    }

    // Run reCAPTCHA v3
    const token = await executeRecaptcha("login_action");
    setLoading(true);
    // Verify on backend
    const verifyRes = await fetch("/api/verify-recaptcha", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        secretKey: auth.companySetting?.google_captcha_secret_key,
      }),
    });

    const verifyData = await verifyRes.json();
    setLoading(false);
    if (!verifyData.success) {
      toast({
        title: "Verification Failed",
        description: "reCAPTCHA validation failed. Try again.",
        variant: "error",
      });
      return;
    }

    // Proceed with the normal login after reCAPTCHA success
    if (!isCorporateLogin) {
      if (!phoneNumber) {
        toast({
          title: "Error!",
          description: "Please enter your phone number",
          variant: "error",
        });
        return;
      }

      setLoading(true);
      dispatch(sendOtp({ mobile: phoneNumber }))
        .unwrap()
        .then(() => {
          setShowOtpForm(true);
          setLoading(false);
        });
    } else {
      if (!username || !password) {
        toast({
          title: "Error!",
          description: "Please fill all required fields",
          variant: "error",
        });
        return;
      }

      setLoading(true);
      dispatch(LoginRegister({ user_name: username, password: password }))
        .unwrap()
        .then((res: any) => {
          console.log("res LoginRegister", res);
          toast({
            title: "Success!",
            description: res?.Message || "Logged in successfully!",
            variant: "success",
          });
          // redirect to dashboard or home page
          if (res.Code == 200) {
            if (cart?.items?.length && auth.user.currentAddress !== null) {
              router.push("/checkout");
            } else {
              if (res?.user?.user_type == "corporate") {
                router.push("/products");
              } else {
                router.push("/");
              }
            }
            setLoading(false);
          } else {
            setLoading(false);
            toast({
              title: "Error!",
              description: res?.Message || "Login failed!",
              variant: "error",
            });
          }
        });
    }
  };

  const handleVerifyOtp = (newOtp: any) => {
    const fullOtp = newOtp.join("");
    console.log("fullOtp", fullOtp, "otp", otp);
    if (newOtp.length !== 4) {
      setErrorMessage("Please enter the complete 4-digit OTP");
      return;
    }
    setLoading(true);
    dispatch(verifyOtp({ mobile: phoneNumber, otp: fullOtp }))
      .unwrap()
      .then((res: any) => {
        console.log("res", res);
        toast({
          title: "Success!",
          description: res?.message_en || "Logged in successfully!",
          variant: "success",
        });
        // redirect to dashboard or home page
        if (cart?.items?.length && auth?.user?.currentAddress !== null) {
          router.push("/checkout");
        } else {
          router.push("/");
        }
        setLoading(false);
      })
      .catch((error: any) => {
        setLoading(false);
        console.error("OTP Verification Error:", error);
        toast({
          title: "Error!",
          description: error?.message_en || "Failed to verify OTP.",
          variant: "error",
        });
      });
  };

  const handleOtpChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;

    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input automatically
    if (value && index < 3) {
      otpInputRefs.current[index + 1]?.focus();
    }

    // 🔥 Auto submit when all 4 digits are filled
    if (newOtp.join("").length == 4) {
      console.log("called otp verify:", newOtp);
      handleVerifyOtp(newOtp);
    }
  };

  const handleOtpKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    // Handle backspace to move focus to the previous input field
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleForgotPasswordProceed = (displayScreen: any) => {
    if (displayScreen == "username") {
      handleForgetUsername();
    } else if (displayScreen == "otp") {
      handleForgetOtp();
    } else {
      handleUpdatePassword();
    }
  };

  const handleForgetUsername = () => {
    setLoading(true);
    const payload = {
      user_name: usernameForget,
      country_id: "2229",
    };
    API.forgetPassword(payload)
      .then((response) => {
        // console.log("forgetPassword response:", response.data);
        if (response.data.Code == 200) {
          toast({
            title: "Success!",
            description: response.data?.message_en || "user found.",
            variant: "success",
            isOutline: true,
          });
          setDisplayScreen("otp");
        } else {
          toast({
            title: "Info!",
            description: response.data?.message_en || "No user found.",
            variant: "error",
            isOutline: true,
          });
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        toast({
          title: "Error!",
          description: "Unable to process request.",
          variant: "error",
          isOutline: true,
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleForgetOtp = () => {
    setLoading(true);
    const payload = {
      mobile: "580637124",
      otp: otpForget,
    };
    API.CheckUserOtp(payload)
      .then((response) => {
        if (response.data.Code == 200) {
          toast({
            title: "Success!",
            description: response.data?.Message || "OTP Varified.",
            variant: "success",
            isOutline: true,
          });
          setDisplayScreen("newpassword");
        } else {
          toast({
            title: "Info!",
            description: response.data?.Message || "OTP not varified.",
            variant: "error",
            isOutline: true,
          });
        }
      })
      .catch((error) => {
        console.error("Error fetching company settin:", error);
        toast({
          title: "Error!",
          description: "Unable to process request.",
          variant: "error",
          isOutline: true,
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleUpdatePassword = () => {
    setLoading(true);
    const payload = {
      country_id: "2229",
      mobile: "580637124",
      user_name: usernameForget,
      otp: otpForget,
      password: passwordForget,
    };
    API.resetPassword(payload)
      .then((response) => {
        // console.log("resetPassword response:", response.data);
        if (response.data.Code == 200) {
          toast({
            title: "Success!",
            description:
              response.data?.message_en || "Password is updated successfully.",
            variant: "success",
            isOutline: true,
          });
          setDisplayScreen("username");
          setIsModalOpen(false);
          setUsernameForget("");
          setOtpForget("");
          setPasswordForget("");
        } else {
          toast({
            title: "Info!",
            description:
              response.data?.message_en ||
              "Password is not updated successfully.",
            variant: "error",
            isOutline: true,
          });
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        toast({
          title: "Error!",
          description: "Unable to process request.",
          variant: "error",
          isOutline: true,
        });
      })
      .finally(() => {
        setLoading(false);
        setIsModalOpen(false);
        setUsernameForget("");
        setOtpForget("");
        setPasswordForget("");
      });
  };

  return (
    <>
      {loading && <Loader loading={loading} />}
      <div className="nc-PageLogin my-5" data-nc-id="PageLogin">
        <div className="container text-center">
          <div className="mx-auto align-middle px-5 py-3 max-w-md rounded-lg bg-[hsl(var(--background))] dark:border">
            {/* Header with back arrow */}
            <div className="relative flex items-center gap-2 justify-start pt-5">
              <Link href="/" className="">
                <FaArrowLeft className="text-md" />
              </Link>
              <h6 className="text-md font-semibold leading-[115%] md:leading-[115%]">
                {showOtpForm ? "Confirm Your Phone Number" : "Login"}
              </h6>
            </div>

            {errorMessage && (
              <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
                {errorMessage}
              </div>
            )}

            {isCorporateLogin ? (
              // Corporate User Login Form
              <>
                <p className="mt-2 text-sm">
                  Please enter your user name and password
                </p>

                <div className="mt-5 space-y-4">
                  <FormItem
                    className="text-neutral-500 font-thin text-sm"
                    label="User Name"
                  >
                    <Input
                      type="text"
                      rounded=""
                      placeholder="User Name"
                      className="border-neutral-300 bg-transparent placeholder:text-neutral-500 focus:border-primary"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </FormItem>

                  <FormItem
                    className="text-neutral-500 font-thin text-sm"
                    label="Password"
                  >
                    <Input
                      type="password"
                      rounded="rounded-none"
                      placeholder="Password"
                      className="border-neutral-300 bg-transparent placeholder:text-neutral-500 focus:border-primary"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </FormItem>

                  <Link
                    href="#"
                    onClick={() => setIsModalOpen(true)}
                    className="flex justify-end text-sm text-secondary"
                  >
                    Forgot Password
                  </Link>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <ButtonPrimary
                    onClick={handleLogin}
                    sizeClass="py-2 px-10"
                    className="w-fit text-[hsl(var(--background))] bg-secondary hover:bg-secondary/80 shadow-none"
                  >
                    Proceed
                  </ButtonPrimary>
                </div>

                <div className="flex flex-col items-center justify-center gap-2 pt-2">
                  <button
                    onClick={() => setIsCorporateLogin(false)}
                    className="text-sm text-primary"
                  >
                    Login as Home User
                  </button>
                </div>
              </>
            ) : (
              <>
                {showOtpForm ? (
                  // OTP Verification Form
                  <div className="p-5">
                    <p className="mb-5 mt-2 text-base font-normal">
                      Please type the verification code sent to your number
                      <span className="font-semibold">+{phoneNumber}</span>
                      <button
                        onClick={() => setShowOtpForm(false)}
                        className="text-sm mx-1 text-secondary underline"
                      >
                        Edit
                      </button>
                    </p>

                    <div className="flex justify-center mx-auto w-60 items-center space-x-2">
                      {otp.map((digit, index) => (
                        <Input
                          key={index}
                          type="password" // Use tel for numeric keypad on mobile
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(e, index)}
                          onKeyDown={(e) => handleOtpKeyDown(e, index)}
                          className="w-10 h-10 text-center text-xl items-center font-bold border border-neutral-300 rounded-lg shadow-md focus:border-primary focus:ring-0"
                          rounded="" // Override default rounded to apply custom rounded-lg
                          ref={(el) => (otpInputRefs.current[index] = el)}
                          autoFocus={index === 0} // Autofocus the first input field
                        />
                      ))}
                    </div>

                    <div className="flex flex-col items-center justify-center mt-6">
                      <ButtonSecondary
                        onClick={() => handleVerifyOtp(otp)}
                        sizeClass="py-2 px-10"
                        className="w-fit text-[hsl(var(--background))] bg-secondary hover:bg-secondary/80"
                      >
                        Verify
                      </ButtonSecondary>
                    </div>
                  </div>
                ) : (
                  // Phone Number Input Form
                  <>
                    {/* Prompt */}
                    <p className="mb-5 mt-2 text-base font-normal">
                      Please enter your phone number
                    </p>

                    {/* Phone Number Form */}
                    <div className="space-y-4 ">
                      <span className="font-normal text-sm">Phone Number</span>
                      <div className="flex w-full overflow-hidden rounded-xl border border-neutral-300 bg-transparent focus-within:border-primary">
                        {/* Dropdown for country code */}
                        <select
                          disabled
                          className="appearance-none w-fit bg-gray border-none py-3 text-center text-sm font-medium"
                          aria-label="Country Code"
                        >
                          <option value="966">966</option>
                          {/*<option value="973">973</option>
                          <option value="965">965</option>*/}
                        </select>

                        {/* Mobile number input */}
                        <Input
                          type="tel"
                          rounded="rounded-none"
                          sizeClass="h-full px-4 py-3"
                          placeholder="Mobile"
                          className="w-full border-none bg-transparent placeholder:text-neutral-500 focus:border-transparent focus:ring-0"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          maxLength={9}
                        />
                      </div>

                      {/* Login Button */}
                      <div className="flex flex-col items-center justify-center">
                        <ButtonSecondary
                          onClick={handleLogin}
                          sizeClass="py-2 px-10"
                          className="w-fit text-[hsl(var(--background))] bg-secondary hover:bg-secondary/80"
                        >
                          Login
                        </ButtonSecondary>
                      </div>

                      {/* Login as Corporate User Link */}
                      <div className="flex flex-col items-center justify-center">
                        <button
                          onClick={() => setIsCorporateLogin(true)}
                          className="text-sm text-primary"
                        >
                          Login as Corporate User
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <div className="">
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-[100%] max-w-sm rounded bg-white p-5 shadow-xl">
              {/* Modal Header */}
              <div className="mb-4 flex items-center border-b justify-between">
                <h3 className="text-lg font-medium text-gray-900">
                  Forgot Password?
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 font-medium hover:text-gray-600"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              {/* Modal Body */}
              <p className="mb-4 text-sm text-gray-600 text-center">
                {displayScreen == "username" &&
                  `Enter your username for the verification process. We will send 4
                digit code to your number.`}
                {displayScreen == "otp" &&
                  "Enter the verification code we just sent on your username."}
                {displayScreen == "newpassword" && "Enter your new password."}
              </p>

              {displayScreen == "username" && (
                <FormItem label="User Name" className="mb-4 font-normal">
                  <Input
                    type="text"
                    rounded="rounded-none"
                    placeholder="User Name"
                    value={usernameForget}
                    onChange={(e) => setUsernameForget(e.target.value)}
                    className="w-full border border-gray-300 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus:border-primary focus:outline-none"
                  />
                </FormItem>
              )}

              {displayScreen == "otp" && (
                <FormItem label="OTP" className="mb-4 font-normal">
                  <Input
                    type="text"
                    rounded="rounded-none"
                    placeholder="Otp"
                    value={otpForget}
                    onChange={(e) => setOtpForget(e.target.value)}
                    className="w-full border border-gray-300 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus:border-primary focus:outline-none"
                  />
                </FormItem>
              )}

              {displayScreen == "newpassword" && (
                <FormItem label="New Password" className="mb-4 font-normal">
                  <Input
                    type="text"
                    rounded="rounded-none"
                    placeholder="New Password"
                    value={passwordForget}
                    onChange={(e) => setPasswordForget(e.target.value)}
                    className="w-full border border-gray-300 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus:border-primary focus:outline-none"
                  />
                </FormItem>
              )}

              {/* Modal Footer */}
              <div className="text-right">
                <ButtonPrimary
                  sizeClass="py-2 px-10"
                  onClick={() => handleForgotPasswordProceed(displayScreen)}
                  className="w-fit ms-auto bg-secondary hover:bg-secondary/80 text-[hsl(var(--background))]"
                >
                  Proceed
                </ButtonPrimary>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default PageLogin;
