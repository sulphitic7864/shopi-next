"use client";

import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { usePathname, useRouter } from "next/navigation";
import type { RootState } from "@/redux/store";
import axiosInstance from "@/axios/axiosInstance";
import { useToast } from "@/hooks/use-toast";
import API from "@/axios/api";
import { useDispatch } from "react-redux";
import { clearAuth } from "@/redux/features/authSlice";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const auth = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const dispatch = useDispatch();

  // ✅ Track if retry has already been attempted
  const hasRetried = useRef(false);

  // Check Redux auth.user
  // useEffect(() => {
  //   if (!auth?.user && pathname !== "/login" && pathname !== "/") {
  //     router.push("/login");
  //   }
  // }, [auth?.user, pathname, router]);

  // Setup axios interceptor (only once)
  useEffect(() => {
    const interceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.code === "ERR_NETWORK") {
          if (!hasRetried.current) {
            hasRetried.current = true; // ✅ retry only once
            console.warn(
              "Network error detected, retrying company settings..."
            );

            const companyPayload: any = {
              location_date: new Date().toISOString().split("T")[0],
              user_id: "",
            };

            try {
              const companyRes =
                await API.getCompanysettingWithAuth(companyPayload);
              console.log("companysetting response:", companyRes.data);
              return Promise.reject(error); // don't redirect if retry works
            } catch (retryErr) {
              console.error("companysetting failed after retry:", retryErr);
              // ✅ If already retried or retry failed → show toast + redirect
              toast({
                title: "Authentication Failed!",
                description: "Please login again.",
                variant: "destructive",
                isOutline: true,
              });

              console.error("Network error → redirecting to login in 5s...");
              dispatch(clearAuth());
              localStorage.removeItem("address");

              setTimeout(() => {
                router.push("/login");
              }, 5000);
            }
          }
        }

        if (error.response?.status === 401) {
          toast({
            title: "Authentication Failed!",
            description: "Please login again.",
            variant: "destructive",
            isOutline: true,
          });
          console.error("Unauthorized → redirecting to login...");
          dispatch(clearAuth());
          localStorage.removeItem("cart");
          localStorage.removeItem("promotions");
          setTimeout(() => {
            router.push("/login");
          }, 5000);
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axiosInstance.interceptors.response.eject(interceptor);
    };
  }, [router, toast]);

  return <>{children}</>;
}

// "use client";

// import { useEffect } from "react";
// import { useSelector } from "react-redux";
// import { usePathname, useRouter } from "next/navigation";
// import type { RootState } from "@/redux/store";
// import axiosInstance from "@/axios/axiosInstance";
// import { useToast } from "@/hooks/use-toast";
// import API from "@/axios/api";

// export default function AuthGuard({ children }: { children: React.ReactNode }) {
//   const auth = useSelector((state: RootState) => state.auth);
//   const router = useRouter();
//   const pathname = usePathname();
//   const { toast } = useToast();

//   // Redirect if user is not logged in
//   useEffect(() => {
//     if (!auth?.user && pathname !== "/login" && pathname !== "/") {
//       router.push("/login");
//     }
//   }, [auth?.user, pathname, router]);

//   // Axios interceptor
//   useEffect(() => {
//     const interceptor = axiosInstance.interceptors.response.use(
//       (response) => response,
//       async (error) => {
//         if (error.code === "ERR_NETWORK") {
//           console.warn("Network error detected, retrying company settings...");

//           const companyPayload: any = {
//             location_date: new Date().toISOString().split("T")[0],
//             user_id: "",
//           };

//           try {
//             const companyRes =
//               await API.getCompanysettingWithAuth(companyPayload);
//             console.log("companysetting response:", companyRes.data);

//             // ✅ Successfully got settings → don’t redirect, just return reject
//             return Promise.reject(error);
//           } catch (retryErr) {
//             console.error("companysetting failed after ERR_NETWORK:", retryErr);

//             // ❌ Retry also failed → force logout
//             toast({
//               title: "Authentication Failed!",
//               description: "Please login again.",
//               variant: "destructive",
//               isOutline: true,
//             });

//             console.error("Network error → redirecting to login...");
//             localStorage.removeItem("user");
//             localStorage.removeItem("token");
//             localStorage.removeItem("address");
//             setTimeout(() => {
//               router.push("/login");
//             }, 5000);
//           }
//         }

//         if (error.response?.status === 401) {
//           toast({
//             title: "Authentication Failed!",
//             description: "Please login again.",
//             variant: "destructive",
//             isOutline: true,
//           });
//           console.error("Unauthorized → redirecting to login...");
//           localStorage.removeItem("token");
//           localStorage.removeItem("user");
//           setTimeout(() => {
//             router.push("/login");
//           }, 5000);
//         }

//         return Promise.reject(error);
//       }
//     );

//     return () => {
//       axiosInstance.interceptors.response.eject(interceptor);
//     };
//   }, [router, toast]);

//   return <>{children}</>;
// }
