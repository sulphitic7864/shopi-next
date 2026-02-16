import axiosInstance from "./axiosInstance";

const API = {
  // Company settings with user auth
  getCompanysettingWithAuth: (payload: {
    location_date: string | undefined;
    user_id: any;
  }) =>
    axiosInstance.post("/v1/companysetting", payload, {
      useAuth: "userAuth",
    } as any),

  // Company Setting API
  companysetting: (payload: {
    location_date: string | undefined;
    user_id: any;
  }) => axiosInstance.post("/v1/companysetting", payload),

  // 1) Step to send OTP
  LoginRegister: (data: any) =>
    axiosInstance.post("/v1/LoginRegister", data),

  // Step to verify OTP
  CheckUserOtp: (data: { mobile: string; otp: string }) =>
    axiosInstance.post("/v1/CheckUserOtp", data),

  // Step to forgetPassword
  forgetPassword: (data: { user_name: string; country_id: string }) =>
    axiosInstance.post("/v1/forgot_password", data),

  // Step to resetPassword
  resetPassword: (data: any) =>
    axiosInstance.post("/v1/reset_password", data),

  // this api is used to send email verification
  verifyEmailOtp: (payload: { otp: string; user_id: any }) =>
    axiosInstance.post("/v1/verify_email", payload),
  
    // 9. FLS (Route details - GET with query)
    sendCoordinatesToFLS: (lat: string, lon: string) =>
      axiosInstance.get(`/get_route_detail?lat=${lat}&lon=${lon}`),

  // 9. FLS (Route details - GET with query)
  sendCoordinatesToBLS: (lat: string, lon: string) =>
    axiosInstance.get(`/mosque_api_ajax?lat=${lat}&lon=${lon}`),
    // axiosInstance.get(`/get_route_detail?lat=${lat}&lon=${lon}`),

  // Get products by location
  getProducts: (data: any) =>
    axiosInstance.post("/v1/get_products_byloc", data),

  // This API is used to get order detail
  getOrderDetails: (data: {
    client_id: string;
    ord_id?: string;
    user_id: string;
  }) =>
    axiosInstance.post("/v1/getorder_detail", data, {
      useAuth: "userAuth",
    } as any),

  // This API is used to get order logs
  getOrderLogs: (data: { client_id: string; ord_id?: string }) =>
    axiosInstance.post("/v1/order_log", data, { useAuth: "userAuth" } as any),

  // This API is used to get loyalty details
  getLoyaltyDetails: (data: { user_id?: string }) =>
    axiosInstance.post("/v1/get_loyalty_details", data, {
      useAuth: "userAuth",
    } as any),

  // This API is used to get loyalty program data
  getloyaltyProgramData: (data: { user_id?: string }) =>
    axiosInstance.post("/v2/loyalty_program_data", data, {
      useAuth: "userAuth",
    } as any),

  // This API is used to update marketing SMS preference
  marketingSmsUpdate: (data: { user_id: string }) =>
    axiosInstance.post("/v1/marketing_sms_update", data, {
      useAuth: "userAuth",
    } as any),

  // This API is used to update marketing SMS preference
  emailNotificationUpdate: (data: { user_id: string }) =>
    axiosInstance.post("/v1/email_notification_update", data, {
      useAuth: "userAuth",
    } as any),

  // This API is used to update marketing SMS preference
  promotionNotificationUpdate: (data: { user_id: string }) =>
    axiosInstance.post("/v1/promotion_notification_update", data, {
      useAuth: "userAuth",
    } as any),

  // User Profile
  updateProfile: (data: any) =>
    axiosInstance.post("/v1/updateprofile", data, {
      useAuth: "userAuth",
    } as any),

  // Create Footbal Registration
  getFootbalRegistration: (data: any) =>
    axiosInstance.post("/v1/get_customer_football_club", data, {
      useAuth: "userAuth",
    } as any),

  // Create Footbal Registration
  CreateFootbalRegistration: (data: any) =>
    axiosInstance.post("/v1/create_football_registration", data, {
      useAuth: "userAuth",
    } as any),

  getCartParameters: (data: any) =>
    axiosInstance.post("/v1/get_cart_parameters", data, {
      useAuth: "userAuth",
    } as any),

  // Get user profile (needs user auth)
  getUserProfile: () =>
    axiosInstance.get("/v1/profile", { useAuth: "userAuth" } as any),

  // Get orders (needs user auth)
  getOrders: (data: {
    client_id: string;
    ord_id?: string;
    page?: string;
    user_id: string;
  }) =>
    axiosInstance.post("/v1/getorders", data, { useAuth: "userAuth" } as any),

  getCancelReasons: (data: any) =>
    axiosInstance.request({
      method: "get",
      url: "/v1/CancelReasons",
      data, // body will go through
      useAuth: "userAuth",
    } as any),

  // This API is used to cancel order
  cancelOrder: (data: any) =>
    axiosInstance.post("/v1/CancelOrder", data, { useAuth: "userAuth" } as any),

  //  Payment callback
  paymentCallback: (data: any) =>
    axiosInstance.post("/v1/payment-callback", data, {
      useAuth: "userAuth",
    } as any),

  // This API is used to get promo discount
  getPromoDiscount: (data: any) =>
    axiosInstance.post("/v1/get_promo_discount", data, {
      useAuth: "userAuth",
    } as any),

  // Wallet details (needs user auth)
  getWalletDetails: (data: { user_id: string }) =>
    axiosInstance.post("/v1/get_wallet_details", data, {
      useAuth: "userAuth",
    } as any),

  saveOrder: (data: any) =>
    axiosInstance.post("/v1/save_order_new", data, {
      useAuth: "userAuth",
    } as any),

  // Add new address (needs user auth)
  addNewAddresses: (data: any) =>
    axiosInstance.post("/v1/newaddress", data, { useAuth: "userAuth" } as any),

  editAddress: (data: any) =>
    axiosInstance.post("/v1/edit_address", data, {
      useAuth: "userAuth",
    } as any),

  // endpoint → Deactivate Account
  deactivateAccount: (data: { customer_id: string }) =>
    axiosInstance.post("/v1/deactivate_account", data, {
      useAuth: "userAuth",
    } as any),

  // this api is used to logout the user
  logout: (data: { user_id: string }) =>
    axiosInstance.post("/v1/logout", data, { useAuth: "userAuth" } as any),
};

export default API;
