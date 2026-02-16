"use client";

import AlhazamButton from "@/shared/Button/alhazamButton";
import Link from "next/link";
import Toggle from "@/shared/Toggle/Toggle";
import { usePathname } from "next/navigation";
import { CiWallet } from "react-icons/ci";
import { TbSitemapOff } from "react-icons/tb";
import { GiPointyHat } from "react-icons/gi";
import Loyaltybtn from "@/shared/Button/Loyaltybtn";
import { FaRegUser } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { BsBoxSeam } from "react-icons/bs";
import { FaRegEnvelope } from "react-icons/fa";
import { useState, useEffect } from "react";
import { CiPhone } from "react-icons/ci";
import { MdOutlineMailOutline } from "react-icons/md";
import { PiElevatorLight } from "react-icons/pi";
import { LiaSignOutAltSolid } from "react-icons/lia";
import { CiCreditCard2 } from "react-icons/ci";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser, updateUser } from "@/redux/features/authSlice";
import { RootState } from "@/redux/rootReducer";
import API from "@/axios/api";
import Loader from "@/components/Loader";
import { useToast } from "@/hooks/use-toast";

interface ProfileSidebarProps {
  closeSideBar: () => void;
}

const ProfileSidebar = ({ closeSideBar }: ProfileSidebarProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch<any>();
  const auth = useSelector((state: RootState) => state.auth);
  const { toast } = useToast();

  // const [loyaltyProgramData, setLoyaltyProgramData] =useState({});

  //   useEffect(() => {
  //   const fetchLoyaltyProgramData = async () => {
  //     setLoading(true);
  //     try {
  //       const res = await API.getloyaltyProgramData({
  //         user_id: "1"
  //        });
  //       console.log("response getLoyaltyProgramData", res.data);
  //       setLoyaltyProgramData(res.data);
  //     } catch (err) {
  //       console.error("Error fetching getLoyaltyProgramData:", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchLoyaltyProgramData();
  // }, []);

  interface User {
    marketing_sms_allowed?: number;
    allow_email_notification?: number;
    allow_promotion_notification?: number;
    user_id?: string;
    email?: string;
    mobile?: string;
  }

  useEffect(() => {
    // Check if window is defined to ensure this runs only on the client-side
    if (typeof window !== "undefined") {
      console.log("auth", auth.user);
      if (auth?.user) {
        // Parse the JSON string back into a JavaScript object
        setUser(auth.user);
      }
    }
  }, [auth.user]);

  const handleLogout = () => {
    // dispatch(logoutUser({ user_id: user?.user_id  }));
    setLoading(true)
    if (user && user.user_id) {
      dispatch(logoutUser({ user_id: user.user_id }))
        .unwrap()
        .then(() => {
          toast({
          title: "Success",
          description: "Logout successfully!",
          variant: "success",
        });
          router.push("/");
        });
        setLoading(false)
    } else {
      console.error("Something went wrong. Cannot log out.");
      setLoading(false)
      toast({
        title: "Error",
        description: "Unable to process request.",
        variant: "destructive",
      });
    }
  };

  const smsUpdateHandler = async (checked: boolean) => {
    console.log("checked", checked);
    setLoading(true);
    try {
      const res = await API.marketingSmsUpdate({
        user_id: "1",
      });
      console.log("response marketingSmsUpdate", res.data);
      if (res.data.Code === 200) {
        const updatedUser = { ...user, marketing_sms_allowed: checked ? 1 : 0 };
        dispatch(updateUser(updatedUser));

        toast({
          title: "Success",
          description: "SMS preference updated successfully.",
          variant: "success",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to update SMS preference.",
          variant: "destructive",
        });
      }
      // setLoyaltyProgramData(res.data);
    } catch (err) {
      console.error("Error marketingSmsUpdate:", err);
      toast({
        title: "Error",
        description: "Unable to process request.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const emailUpdateHandler = async (checked: boolean) => {
    setLoading(true);
    try {
      const res = await API.emailNotificationUpdate({
        user_id: "1",
      });
      console.log("response marketingSmsUpdate", res.data);
      if (res.data.Code === 200) {
        const updatedUser = {
          ...user,
          allow_email_notification: checked ? 1 : 0,
        };
        dispatch(updateUser(updatedUser));

        toast({
          title: "Success",
          description: "Email preference updated successfully.",
          variant: "success",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to update Email preference.",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("Error marketingSmsUpdate:", err);
      toast({
        title: "Error",
        description: "Unable to process request.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const promotionUpdateHandler = async (checked: boolean) => {
    setLoading(true);
    try {
      const res = await API.promotionNotificationUpdate({
        user_id: "1",
      });
      console.log("response marketingSmsUpdate", res.data);
      if (res.data.Code === 200) {
        const updatedUser = {
          ...user,
          allow_promotion_notification: checked ? 1 : 0,
        };
        dispatch(updateUser(updatedUser));

        toast({
          title: "Success",
          description: "Promotion preference updated successfully.",
          variant: "success",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to update Promotion preference.",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("Error marketingSmsUpdate:", err);
      toast({
        title: "Error",
        description: "Unable to process request.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const links = [
    { label: "My Personal Info", href: "/profile", icon: <FaRegUser /> },
    {
      label: "Addresses",
      href: "/profile/addresses",
      icon: <IoLocationOutline />,
    },
    { label: "My Orders", href: "/profile/orders", icon: <BsBoxSeam /> },
    { label: "Wallet", href: "/profile/wallet", icon: <CiWallet /> },
  ];

  // const pathname=usePathname();
  const notifylinks = [
    {
      label: "SMS Notifications",
      key: "marketing_sms_allowed",
      icon: <FaRegEnvelope />,
      value: auth.user?.marketing_sms_allowed === 1,
      handler: (checked: boolean) => smsUpdateHandler(checked),
    },
    {
      label: "Email Notifications",
      key: "allow_email_notification",
      icon: <FaRegEnvelope />,
      value: auth.user?.allow_email_notification === 1,
      handler: (checked: boolean) => emailUpdateHandler(checked),
    },
    {
      label: "Offers & Promotions Notification",
      key: "allow_promotion_notification",
      icon: <FaRegEnvelope />,
      value: auth.user?.allow_promotion_notification === 1,
      handler: (checked: boolean) => promotionUpdateHandler(checked),
    },
  ];

  if (loading) return <Loader loading={loading} />;
  return (
    <div className="w-full bg-white h-full">
      <div className="bg-gray-100 p-4">
      <span onClick={()=>closeSideBar()} className="md:hidden flex justify-end p-0 transition-all cursor-pointer font-bold hover:text-red-500">X</span>
        <h2 className="text-sm font-semibold">Welcome Berain Customer</h2>
        <h2 className="text-sm font-semibold">My BFM Registration</h2>
      </div>
      <div className="text-center">
        <AlhazamButton />
      </div>
      <div className="">
        <p className="text-xs font-semibold px-5 mt-2">Your Dashboard</p>
      </div>
      <div className="mt-2 flex gap-2 pl-8 ">
        <div className="text-xs font-semibold">
          <span className="bg-secondary/20 text-secondary px-3 py-2 flex flex-col items-center rounded">
            <span className="flex items-center gap-1">
              <CiWallet className="text-base bg-secondary rounded-full text-white " />
              <span className="text-xs font-semibold">Wallet</span>
            </span>
            <span>0</span>
          </span>
        </div>
        <div className="text-xs font-semibold">
          <span className="bg-secondary/20 text-secondary px-1 py-2 flex flex-col items-center rounded">
            <span className="flex items-center gap-1 ">
              <TbSitemapOff className="text-base bg-secondary text-white rounded-full " />
              <span className="text-xs font-semibold">Free Items</span>
            </span>
            <span>0</span>
          </span>
        </div>

        <div className="text-xs font-semibold">
          <span className="bg-secondary/20 text-secondary px-3 py-2 flex flex-col items-center rounded">
            <span className="flex items-center gap-1">
              <GiPointyHat className="text-base text-white bg-secondary rounded-full" />
              <span className="text-xs font-semibold">Points</span>
            </span>
            <span>0.0</span>
          </span>
        </div>
      </div>

      <div className="">
        <Loyaltybtn />
      </div>
      <div className="my-5 font-semibold text-md text-bold text-primary text-center ">
        My Account
      </div>
      <ul className="space-y-1 px-3">
        {links.map((l, i) => (
          <li key={`account-${i}`} className="">
            <Link
              href={l.href}
              className={`rounded-lg px-4 py-2 text-sm flex justify-between items-center ${
                pathname === l.href
                  ? "bg-primary text-white font-light"
                  : "text-gray-700 hover:bg-gray "
              }`}
            >
              <div className="flex gap-2 items-center">
                <span
                  className={`text-base p-2 bg-neutral-100 rounded-full text-primary`}
                >
                  {l.icon}
                </span>
                <span className="font-medium">{l.label}</span>
              </div>
              <span className="text-gray-500 text-md font-semibold">&gt;</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="my-4 text-center text-primary font-semibold text-md text-bold">
        Notification Settings
      </div>
      <ul>
        {notifylinks.map((l, i) => (
          <li
            key={`Settings-${i}`}
            className="rounded-lg px-7 py-2 text-sm flex gap-2 items-center"
          >
            <div className="flex gap-2 items-center">
              <span
                className={`text-base p-2 bg-neutral-100 rounded-full text-primary`}
              >
                {l.icon}
              </span>
              <span className="font-medium">{l.label}</span>
            </div>
            <Toggle
              id={l.key}
              name={l.key}
              defaultChecked={l.value}
              className="ml-auto"
              onChange={(checked: any) => {
                setUser((prev: any) => ({
                  ...prev,
                  [l.key]: checked ? 1 : 0,
                }));
                l.handler(checked);
              }}
            />
          </li>
        ))}
      </ul>

      <div className="my-4 text-center text-primary font-semibold text-md text-bold">
        Contact Us
      </div>
      <ul className=" px-3">
        {/* Call Us section */}
        <li
          key={"userMobile"}
          className="flex justify-between items-center px-4 py-2 text-sm"
        >
          <div className="flex items-center gap-2">
            <span className="text-base p-2 bg-neutral-100 rounded-full text-primary">
              <CiPhone />
            </span>
            <span className="font-medium">Call Us</span>
          </div>
          <a
            href={user?.mobile}
            className="text-white bg-primary rounded-full px-4 py-1 text-sm font-semibold"
          >
            {user?.mobile}
          </a>
        </li>

        {/* info@berain.com.sa section */}
        <li
          key={"userEmail"}
          className="flex items-center gap-2 px-4 py-2 text-sm"
        >
          <span className="text-base p-2 bg-neutral-100 rounded-full text-primary">
            <MdOutlineMailOutline />
          </span>
          <span className="font-medium">{user?.email}</span>
        </li>

        {/* VAT Certificate button */}
        <li key={"userVat"} className="flex items-center gap-2 px-4  text-sm">
          <button
            className="flex items-center gap-2 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray w-full text-left"
            onClick={() => console.log("Show VAT Certificate modal")}
          >
            <span className="text-base p-2 bg-neutral-100 rounded-full text-primary">
              <PiElevatorLight />
            </span>
            <span className="font-medium">VAT Certificate</span>
          </button>
        </li>

        {/* CR # 1010650807 section */}
        <li
          key={"userCR"}
          className="flex items-center gap-2 px-4 py-2 text-sm"
        >
          <span className="text-base p-2 bg-neutral-100 rounded-full text-primary">
            <CiCreditCard2 />
          </span>
          <span className="font-medium">CR # 1010650807</span>
        </li>
      </ul>

      {/* Sign Out button */}
      <div className="my-6 text-center">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-primary font-semibold mx-auto"
        >
          <LiaSignOutAltSolid size={20} className="rotate-180" />
          Sign out
        </button>
      </div>
    </div>
  );
};

export default ProfileSidebar;
