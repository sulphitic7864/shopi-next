"use client";

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "@/axios/api";

// 🔹 Send OTP
export const LoginRegister = createAsyncThunk(
  "auth/LoginRegister",
  async (payload: { user_name: string; password: string }, thunkAPI) => {
    try {
      const res = await API.LoginRegister(payload);

      if (res.data?.status === true || res.data?.Code === 200) {
        console.log("res LoginRegister", res.data);
        const user = res.data?.user?.[0] || null;
        const userType = res.data?.user_type || "";
        const finalUser = user ? { ...user, user_type: userType } : null;
        const token = res.data?.getToken?.auth || null;
        const address = res.data?.address || null;
        const currentAddress = res.data?.address[0] || null;

        // ✅ save to localStorage
        localStorage.setItem(
          "user",
          finalUser ? JSON.stringify(finalUser) : ""
        );
        localStorage.setItem("token", token || "");
        localStorage.setItem("currentAddress", JSON.stringify(currentAddress));
        localStorage.setItem(
          "userAddress",
          address ? JSON.stringify(address) : ""
        );

        return {
          ...res.data,
          user: finalUser,
          token,
          address,
          currentAddress,
        };
      }

      return thunkAPI.rejectWithValue("Login failed");
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login failed"
      );
    }
  }
);

// 🔹 Send OTP
export const sendOtp = createAsyncThunk(
  "auth/sendOtp",
  async (payload: { mobile: string }, thunkAPI) => {
    try {
      const res = await API.LoginRegister(payload);
      return res.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to send OTP"
      );
    }
  }
);

// 🔹 Verify OTP (Login) + Fetch Company Settings
export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async (payload: { mobile: string; otp: string }, thunkAPI) => {
    try {
      const res = await API.CheckUserOtp(payload);
      if (
        res.data?.getToken?.Code == 200 ||
        res.data?.getToken?.status == true
      ) {
        const user = res.data?.user?.[0] || null;
        const user_type = res.data?.user_type || "";
        const finalUser = user ? { ...user, user_type } : null;
        const token = res.data?.getToken?.auth || null;
        const address = res.data?.address || null;

        // ✅ Store basic auth data
        localStorage.setItem(
          "user",
          finalUser ? JSON.stringify(finalUser) : ""
        );
        localStorage.setItem("token", token || "");
        localStorage.setItem(
          "userAddress",
          address ? JSON.stringify(address) : ""
        );

        let companySetting = null;
        if (user?.user_id) {
          const companyPayload = {
            location_date: new Date().toISOString().split("T")[0],
            user_id: user.user_id,
          };

          try {
            const companyRes = await API.companysetting(companyPayload);
            console.log("companysetting response:", companyRes.data);

            companySetting = companyRes.data.rows || null;
            localStorage.setItem(
              "companySetting",
              JSON.stringify(companySetting)
            );
          } catch (err) {
            console.error("companysetting failed:", err);
          }
        }

        return {
          ...res.data,
          user: finalUser,
          token,
          address,
          companySetting,
        };
      }

      return thunkAPI.rejectWithValue("OTP verification failed");
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "OTP verification failed"
      );
    }
  }
);

// 🔹 Logout
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (payload: { user_id: string }, thunkAPI) => {
    try {
      const res = await API.logout(payload);
      return res.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Logout failed"
      );
    }
  }
);

interface AuthState {
  user: any;
  token: string | null;
  currentFlow: string | null;
  address: any;
  currentAddress: any;
  companySetting: any;
  promotions: any;
  mosqueData: any;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "null")
      : null,
  token:
    typeof window !== "undefined"
      ? localStorage.getItem("token") || null
      : null,
  currentFlow:
    typeof window !== "undefined"
      ? localStorage.getItem("currentFlow") || "home"
      : "home",
  address:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("userAddress") || "null")
      : null,
  currentAddress:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("currentAddress") || "null")
      : null,
  companySetting:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("companySetting") || "null")
      : null,
  promotions:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("promotions") || "null")
      : null,
  mosqueData:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("mosqueData") || "null")
      : null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.address = null;
      state.currentAddress = null;
      state.companySetting = null;
      state.promotions = null;
      state.mosqueData = null;
      state.currentFlow = "home";

      localStorage.removeItem("user");
      localStorage.removeItem("token");
      localStorage.removeItem("currentFlow");
      localStorage.removeItem("userAddress");
      localStorage.removeItem("companySetting");
      localStorage.removeItem("currentAddress");
      localStorage.removeItem("promotions");
      localStorage.removeItem("mosqueData");
    },

    // update user details
    updateUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },

    updateCurrentFlow: (state, action) => {
      state.currentFlow = action.payload;
      localStorage.setItem("currentFlow", action.payload);
    },

    // ✅ New reducer to replace address array
    updateUserAddresses: (state, action) => {
      state.address = action.payload;
      localStorage.setItem("userAddress", JSON.stringify(action.payload));
    },

    // ✅ set current address
    updateCurrentAddress: (state, action) => {
      state.currentAddress = action.payload;
      localStorage.setItem("currentAddress", JSON.stringify(action.payload));
    },

    // ✅ set current address
    updateCompanySetting: (state, action) => {
      state.companySetting = action.payload;
      if (typeof window !== "undefined") {
      localStorage?.setItem("companySetting", JSON.stringify(action.payload));
    }},

    // ✅ New reducer to update promotions
    updatePromotions: (state, action) => {
      state.promotions = action.payload;
      localStorage.setItem("promotions", JSON.stringify(action.payload));
    },

    // ✅ New reducer to update mosque data
    updateMosqueData: (state, action) => {
      state.mosqueData = action.payload;
      localStorage.setItem("mosqueData", JSON.stringify(action.payload));
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Send OTP
      .addCase(sendOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendOtp.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ✅ LoginRegister (Login)
      .addCase(LoginRegister.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(LoginRegister.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.address = action.payload.address;
        state.currentAddress = action.payload.currentAddress;
      })
      .addCase(LoginRegister.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ✅ Verify OTP (Login)
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        console.log("verifyOtp fulfilled:", action.payload);
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.address = action.payload.address;
        state.companySetting = action.payload.companySetting;
        // Update currentAddress only if it's null
        const existingCurrentAddress = state.currentAddress;
        const lastOrderAddress = action.payload.lastOrderAddress || null;

        if (!existingCurrentAddress && lastOrderAddress) {
          state.currentAddress = lastOrderAddress;
          localStorage.setItem(
            "currentAddress",
            JSON.stringify(lastOrderAddress)
          );
        }
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ✅ Logout
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.address = null;
        state.currentAddress = null;
        state.companySetting = null;
        state.promotions = null;
        state.mosqueData = null;
        state.error = null;

        // clear localStorage
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("userAddress");
        localStorage.removeItem("currentAddress");
        localStorage.removeItem("companySetting");
        localStorage.removeItem("promotions");
        localStorage.removeItem("mosqueData");
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  clearAuth,
  updateUser,
  updateCurrentFlow,
  updateUserAddresses,
  updateCurrentAddress,
  updateCompanySetting,
  updatePromotions,
  updateMosqueData,
} = authSlice.actions;
export default authSlice.reducer;
