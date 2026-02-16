// src/axios/axiosInstance.ts
import axios from "axios";
import https from "https";

const httpsAgent = new https.Agent({
  rejectUnauthorized: true,
});

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
  httpsAgent,
});

axiosInstance.interceptors.request.use((config: any) => {
  const userToken =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const defaultToken = "060fac9a80afec9b95eb292ad884c5f5";

  // ✅ Case 1: Explicit userAuth required
  if (config.useAuth === "userAuth") {
    if (userToken) {
      config.headers.Authorization = userToken;
    } else {
      // ❌ No user token available → throw a synthetic 401
      return Promise.reject({
        response: {
          status: 401,
          data: { message: "User token missing or expired" },
        },
      });
    }
  }
  // ✅ Case 2: Normal API (no userAuth flag)
  else {
    config.headers.Authorization = defaultToken;
  }

  return config;
});

export default axiosInstance;
