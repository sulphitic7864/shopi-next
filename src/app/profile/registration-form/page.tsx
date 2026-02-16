"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import reward from "src/assets/images/reward.png";
import Checkbox from "@/shared/Checkbox/Checkbox";
import Button from "@/shared/Button/Button";
import { RootState } from "@/redux/rootReducer";
import API from "@/axios/api";
import Loader from "@/components/Loader";
import { useToast } from "@/hooks/use-toast";
import { useDispatch, useSelector } from "react-redux";

const RegistrationForm = () => {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isEditing, setIsEditing] = useState(false); // controls edit/view mode
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<any>({
    firstName: "",
    dateRange: "",
    club: "",
    other_club: "",
    gender: "",
    date_of_birth: "",
    city_id: "",
    source: "",
  });

  // keep a copy of initial state for change detection
  const [initialData, setInitialData] = useState(formData);

  const auth = useSelector((state: RootState) => state.auth);
  const { toast } = useToast();

  useEffect(() => {
    fetchRegistrationData();
  }, []);

  const ageRanges = [
    {
      id: 2,
      ageTitle_en: "Below 15",
      ageTitle_ar: "أقل من ١٥ سنة",
    },
    {
      id: 3,
      ageTitle_en: "15 - 25",
      ageTitle_ar: "من ١٦ الي ٢٥ سنة",
    },
    {
      id: 4,
      ageTitle_en: "26 - 40",
      ageTitle_ar: "من ٢٦ إلى ٤٠ سنة",
    },
    {
      id: 5,
      ageTitle_en: "Above 40",
      ageTitle_ar: "اكبر من ٤٠ سنة",
    },
  ];

  // track input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value, name } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [id || name]: value,
    }));
  };

  const fetchRegistrationData = async () => {
    try {
      setLoading(true);
      const payload = {
        country_id: auth.user?.country_id || 1,
        customer_id: auth.user?.user_id,
      };
      const res = await API.getFootbalRegistration(payload);
      console.log("response getFootbalRegistration", res.data);

      if (res.data.Code === 200) {
        const data = res.data?.sports_information;

        // ✅ Map API fields to form field names
        const mappedData = {
          firstName: data.name || "",
          dateRange: data.date_range_id || "",
          club: data.football_club_id || "",
          other_club: data.other_club || "",
          gender: data.gender || "",
          date_of_birth:
            data.date_of_birth !== "0000-00-00" ? data.date_of_birth : "",
          city_id: data.city_id || "",
          source: data.source || "",
        };

        setFormData(mappedData);
        setInitialData(mappedData); // so changes can be detected

        toast({
          title: "Success",
          description: "Data loaded successfully!",
          variant: "success",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to load data.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error fetching sports info:", error);
      toast({
        title: "Error",
        description: "Failed to load data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // toggle edit/update
  const handleButtonClick = async () => {
    if (!isEditing) {
      setIsEditing(true); // enable fields
      return;
    }

    // detect changes
    const hasChanges = JSON.stringify(formData) !== JSON.stringify(initialData);
    if (hasChanges && termsAccepted) {
      try {
        // 🔹 Call API with formData
        console.log("Sending updated data:", formData);

        const payload = {
          country_id: auth.user?.country_id,
          customer_id: auth.user?.user_id,
          date_range_id: formData?.dateRange,
          football_club_id: "5",
          gender: formData?.gender,
          name: formData?.firstName,
          other_club: "",
        };

        const res = await API.CreateFootbalRegistration(payload);
        console.log("response CreateFootbalRegistration", res.data);
        if (res.data.Code === 200) {
          toast({
            title: "Success",
            description: "Data updated successfully!",
            variant: "success",
          });
        } else {
          toast({
            title: "Error",
            description: "Failed to update data.",
            variant: "destructive",
          });
        }

        // update initialData to new snapshot
        setInitialData(formData);
      } catch (error: any) {
        console.error("Error updating data:", error);
        toast({
          title: "Error",
          description: error?.message || "Failed to update data.",
          variant: "destructive",
        });
      }
    }

    setIsEditing(false); // back to view mode
    setTermsAccepted(false); // reset terms
  };

  return (
    <>
      {loading && <Loader loading={loading} />}
      <div className="p-6">
        <div className="flex items-center justify-center">
          <Image src={reward} alt="reward" width={270} height={270} />
        </div>
        <p className="text-gray-700">
          Fill the fields and support your favourite club <br /> and get free
          cartons
        </p>

        {/* First Name */}
        <div className="mt-4">
          <label htmlFor="firstName" className="text-sm text-gray-700 ">
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            value={formData.firstName}
            onChange={handleChange}
            disabled={!isEditing}
            className=" w-[500px] mt-1 block rounded-md p-2 bg-white disabled:bg-gray/50 disabled:opacity-70 focus:ring-0 focus:border-secondary focus:border-2 border-gray-100"
          />
        </div>

        {/* Date Range */}
        <div className="mt-4">
          <label htmlFor="dateRange" className="text-sm text-gray-700">
            Date Range
          </label>
          <select
            id="dateRange"
            value={formData.dateRange || ""} // Ensure value is never undefined
            onChange={handleChange}
            disabled={!isEditing}
            className="w-[500px] mt-1 block border border-gray-300 rounded-md p-2 bg-white disabled:bg-gray/50 disabled:opacity-70 focus:border-secondary focus:border-2 focus:ring-0 border-gray-100"
          >
            <option value="">Select</option>
            {ageRanges.map((range) => (
              <option key={range.id} value={range.id}>
                {range?.ageTitle_en}
              </option>
            ))}
          </select>
        </div>

        {/* Club */}
        <div className="mt-4">
          <label htmlFor="club" className="text-sm text-gray-700">
            Choose your favourite club
          </label>
          <input
            type="text"
            id="club"
            value={formData.club}
            onChange={handleChange}
            disabled={!isEditing}
            className="mt-1 block w-[500px] border border-gray-300 rounded-md p-2 bg-white disabled:bg-gray/50 disabled:opacity-70 focus:border-secondary focus:border-2 focus:ring-0 border-gray-100"
          />
        </div>

        {/* Gender */}
        <div className="mt-4">
          <div className="mt-1 flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <span className="block text-md text-gray-700 font-medium">
                Gender:
              </span>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === "female"}
                onChange={handleChange}
                disabled={!isEditing}
                className="text-primary focus:ring-primary"
              />
              <span className="font-medium">Female</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === "male"}
                onChange={handleChange}
                disabled={!isEditing}
                className="text-primary focus:ring-primary"
              />
              <span className="font-medium">Male</span>
            </label>
          </div>
        </div>

        {/* Terms */}
        {isEditing && (
          <div className="flex items-start justify-start mt-5 font-medium">
            <Checkbox
              name="terms"
              sizeClassName="p-0"
              defaultChecked={termsAccepted}
              onChange={() => setTermsAccepted(!termsAccepted)}
              label="I Agree to the Terms and Conditions"
            />
          </div>
        )}

        {/* Button */}
        <div className="flex justify-center items-center mt-5">
          <Button
            sizeClass="py-2 px-10"
            onClick={handleButtonClick}
            disabled={isEditing && !termsAccepted} // disable update until terms checked
            className="bg-[linear-gradient(108.65deg,#f1f8f7_0%,#c5e2e1_100%)]
            hover:bg-[linear-gradient(108.65deg,#c5e2e1_0%,#f1f8f7_100%)] rounded-full text-secondary disabled:opacity-50"
          >
            {isEditing ? "Update" : "Edit"}
          </Button>
        </div>
      </div>
    </>
  );
};

export default RegistrationForm;
