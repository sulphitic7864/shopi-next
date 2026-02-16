"use client";

import React, { useState, useEffect } from "react";
import API from "@/axios/api";
import Loader from "@/components/Loader";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalContent,
  ModalFooter,
} from "@/shared/Model/Model";
import Button from "@/shared/Button/Button";
import { FaChevronDown, FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "@/redux/features/authSlice";
import { RootState } from "@/redux/rootReducer";



const ProfileView = () => {
  const router = useRouter();
  const [user, setUser] = useState<any | null>(null);
  const [mobile, setMobile] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [isDeletionOpen, setIsDeletionOpen] = useState(false); // New state for accordion
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false); // New state for deletion modal

  const { toast } = useToast();
  const dispatch = useDispatch<any>();
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
      const storedUser = auth?.user;
      console.log("storedUser", storedUser);
      if (storedUser && storedUser.user_id) {
        setUser(storedUser);
        setMobile(storedUser.mobile || "");
        setEmail(storedUser.email || "");
        setName(
          storedUser.first_name
            ? `${storedUser.first_name} ${storedUser.last_name || ""}`
            : ""
        );
    }
  }, [auth]);

  const handleVerifyEmail = async () => {
    setModalOpen(true);
  };

  const saveHanderler = async () => {
    if (isEditing) {
      // Save logic
      if (!name.trim()) {
        toast({
          title: "Error",
          description: "Name cannot be empty",
          variant: "destructive",
        });
        return;
      }
      if (!email.trim()) {
        toast({
          title: "Error",
          description: "Email cannot be empty",
          variant: "destructive",
        });
        return;
      }
      try {
        setLoading(true);
        const payload = {
          email: email,
          first_name: name,
          new_password: "",
          old_password: "",
          user_id: user?.user_id,
        };
        const res = await API.updateProfile(payload);
        console.log("Update profile response:", res.data);
        if (res.data?.Code === 200) {
          toast({
          title: "Success",
          description: res.data.Message || "Profile updated successfully!",
          variant: "success",
        });
          const updatedUser = { ...user, first_name: name, email: email };
          dispatch(updateUser(updatedUser));
        } else {
          toast({
          title: "Success",
          description: res.data?.Message || "Failed to update profile.",
          variant: "success",
        });
        }
      } catch (err: any) {
        console.error(err);
        toast({
        title: "Error",
        description: "Unable to process request.",
        variant: "destructive",
      });
      } finally {
        setLoading(false);
        setIsEditing(false);
      }
    }else{
      setIsEditing(true);
    }
  };

  const handleOtpSubmit = async () => {
    if (!otp) {
      toast({
          title: "Error",
          description: "Please enter OTP",
          variant: "destructive",
        });
        return;
    }
    try {
      setLoading(true);
      const res = await API.verifyEmailOtp({
        otp,
        user_id: user?.user_id,
      });
      console.log("OTP verification response:", res.data);

      if (res.data?.email_verified === true) {
        toast({
          title: "Success",
          description: res.data.message_en || "Email verified successfully!",
          variant: "success",
        });
        setModalOpen(false);
        setOtp("");
      } else {
        toast({
          title: "Error",
          description: res.data?.message_en || "Invalid OTP",
          variant: "destructive",
        });
      }
    } catch (err: any) {
      console.error("Error",err);
      toast({
          title: "Error",
          description: err.response?.data?.message || "OTP verification failed",
          variant: "destructive",
        });
    } finally {
      setLoading(false);
      setOtp("");
    }
  };

  // New function to handle account deletion
  const handleDeactivateAccount = async () => {
    if (!user?.user_id) {
      toast({
          title: "Error",
          description: "User ID is missing.",
          variant: "destructive",
        });
      return;
    }
    try {
      const response = await API.deactivateAccount({
        customer_id: user.user_id,
      });
      console.log("Deactivation response:", response.data);

      if (response.data?.Code === 200) {
        toast({
          title: "Success",
          description: response.data.message_en || "Account deleted successfully!",
          variant: "success",
        });
        // Clear local storage and redirect to home
        localStorage.clear();
        router.push("/");
      } else {
        toast({
          title: "Error",
          description: response.data?.message_en || "Failed to delete account.",
          variant: "destructive",
        });
      }
    } catch (err: any) {
      console.error("API call failed:", err);
      toast({
          title: "Error",
          description: err.response?.data?.message ||
          "An error occurred. Please try again later.",
          variant: "destructive",
        });
    } finally {
      setIsDeleteModalOpen(false); // Close the modal
    }
  };

  if (loading) return <Loader loading={loading} />;

  return (<>
  {loading && <Loader loading={loading} />}
    <div>
      <h2 className="text-lg font-semibold mb-4">Add My Personal Info</h2>

      {/* Mobile Input */}
      {!isEditing && (
        <div>
          <label
            htmlFor="mobile"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            Mobile
          </label>
          <input
            type="tel"
            id="mobile"
            name="mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            disabled={!isEditing}
            placeholder="966580637124"
            className={`w-full rounded-lg px-3 py-2 text-base border-gray ${isEditing ? "bg-white" : "bg-gray"}`}
          />
        </div>
      )}

      {/* Full Name Input */}
      <div className="mt-3">
        <label
          htmlFor="name"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={!isEditing}
          placeholder="Berain Customer"
          className={`w-full rounded-lg px-3 py-2 text-base border-gray ${isEditing ? "bg-white" : "bg-gray"}`}
        />
      </div>

      {/* Email Input & Verify Button */}
      <div className="mt-3">
        <label
          htmlFor="email"
          className="mb-2 text-sm font-medium text-gray-700"
        >
          Email
        </label>
        <div className="flex items-center gap-2">
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={!isEditing}
            placeholder="smtayyeb@gmail.com"
            className={`flex-1 rounded-lg text-base border-gray ${isEditing ? "bg-white" : "bg-gray"}`}
          />
          <button
            onClick={handleVerifyEmail}
            disabled={loading}
            className="px-4 py-2 text-white bg-secondary rounded-full whitespace-nowrap disabled:opacity-50"
          >
            {loading ? "Sending..." : "Verify Email"}
          </button>
        </div>
      </div>

      {/* Edit Button */}
      <div className="text-center mt-4">
        <button
          onClick={() => saveHanderler()}
          className="text-white bg-secondary px-28 py-2 rounded-full mt-3"
        >
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>

      {/* Account Deletion Accordion */}
      <div className="mt-8 border-t border-gray-200">
        <button
          className="w-full flex justify-between items-center py-4 text-left font-semibold text-primary"
          onClick={() => setIsDeletionOpen(!isDeletionOpen)}
        >
          <span>Account Deletion</span>
          <FaChevronDown
            className={`transition-transform duration-300 ${isDeletionOpen ? "rotate-180" : ""}`}
          />
        </button>
        {isDeletionOpen && (
          <div className="pb-4">
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="w-full py-3 text-red-500 font-semibold border border-red-500 rounded-lg hover:bg-red-50 transition-colors"
            >
              Delete My Account
            </button>
          </div>
        )}
      </div>

      {/* OTP Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        className="bg-white"
      >
        <ModalHeader>
          <ModalTitle>
            Please type the verification code sent at email
          </ModalTitle>
        </ModalHeader>
        <ModalContent>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full rounded-lg border px-3 py-2 text-base"
          />
        </ModalContent>
        <ModalFooter>
          <Button
            sizeClass="py-2 px-4"
            className="bg-secondary rounded-lg text-white"
            onClick={handleOtpSubmit}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Proceed"}
          </Button>
        </ModalFooter>
      </Modal>

      {/* Account Deletion Confirmation Modal */}
      <Modal
        open={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        className="bg-[hsl(var(--background))]"
      >
        <div className="relative p-8 text-center">
          <h3 className="text-xl font-semibold mb-4">
            Are you sure you want to delete your account?
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            If you have any concerns or feedback, we'd appreciate hearing from
            you by calling our customer care service 920025555.
            <br />
            <br />
            Thank you for being part of our community.
          </p>
          <div className="space-y-5">
            <Button
              onClick={handleDeactivateAccount}
              className="w-full bg-secondary text-white font-medium py-3 rounded-full"
            >
              Confirm Deletion
            </Button>
            <Button
              onClick={() => setIsDeleteModalOpen(false)}
              className="w-full bg-red-50 text-gray-700 font-medium py-3 rounded-full"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  </>);
};

export default ProfileView;
