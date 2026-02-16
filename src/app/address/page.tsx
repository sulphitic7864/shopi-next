"use client";

import React, { useEffect, useState } from "react";
import { IoMdHome } from "react-icons/io";
import { LiaMosqueSolid } from "react-icons/lia";
import GoogleMapComponent from "@/components/GoogleMapComponent";
import { RootState } from "@/redux/rootReducer";
import { useSelector } from "react-redux";
import API from "@/axios/api";
import ButtonSecondary from "@/shared/Button/ButtonSecondary";
import { IoSearch } from "react-icons/io5";
import { useToast } from "@/hooks/use-toast";
import Loader from "@/components/Loader";
import { useDispatch } from "react-redux";
import {
  updateUserAddresses,
  updateCurrentAddress,
  updateMosqueData,
  updateCurrentFlow,
} from "@/redux/features/authSlice";
import { useRouter } from "next/navigation";

const countries = [
  { id: 1, name: "Saudi Arabia" },
  // { id: 2, name: "Bahrain" },
  // { id: 3, name: "Kuwait" },
];

export default function Address() {
  const [active, setActive] = useState("home");
  const [showLocation, setShowLocation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<any | null>(null);
  const [selectedCity, setSelectedCity] = useState<any | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [mapCenter, setMapCenter] = useState<
    | {
        lat: number;
        lng: number;
      }
    | undefined
  >({ lat: 24.71, lng: 46.68 });
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({
    lat: 0,
    lng: 0,
  });
  const [dataFLS, setDataFLS] = useState<any>(null);

  const { toast } = useToast();
  const dispatch = useDispatch();
  const router = useRouter();
  const auth = useSelector((state: RootState) => state.auth);
  const user = useSelector((state: RootState) => state.auth.user);
  const companySetting = useSelector(
    (state: RootState) => state.auth?.companySetting
  );
  const { cities = [], areas = [] } =
    useSelector((state: RootState) => state.auth.companySetting) || {};

  // Set initial map center based on current address
  useEffect(() => {
    console.log("auth.currentAddress", auth.currentAddress)
    if (auth.currentAddress?.add_latitude && auth.currentAddress?.add_longitude) {
      const lat = parseFloat(auth.currentAddress.add_latitude);
      const lng = parseFloat(auth.currentAddress.add_longitude);

      if (!isNaN(lat) && !isNaN(lng)) {
        setMapCenter({ lat, lng });
        setCoords({ lat, lng });
      }
    }
  }, [auth.currentAddress]);

  useEffect(() => {
    if (selectedCountry) {
      geocodeLocation(selectedCountry.name, setMapCenter);
    }

    if (selectedCity) {
      geocodeLocation(selectedCity.city_title_en, setMapCenter);
    }
    setActive(auth?.currentFlow || "home");
  }, [selectedCity, selectedCountry]);

  const handleProceed = async (data: any) => {
    if (user && auth?.currentFlow === "home") {
      await addAddresses(data);
      router.push("/products");
    } else {
      // Update address first
      await dispatch(updateCurrentAddress({ ...data, ...dataFLS }));

      // Prepare mosque data, wait for completion, then redirect
      await prepareMosqueData(data);

      // router.push("/products");
      router.push("/products");
    }
  };

  const prepareMosqueData = async (data: any) => {
    if (active === "mosque" && auth.mosqueData.length > 0 && data) {
      const mosqueDataWithAddress =
        auth.mosqueData.map((mosque: any) => ({
          ...mosque,
          country_en: dataFLS?.country_en,
          country_ar: dataFLS?.country_ar,
          country_id: dataFLS?.country_id || 1,
          cityname_en: dataFLS?.cityname_en || "",
          cityname_ar: dataFLS?.cityname_ar || "",
          city_id: dataFLS?.city_id || null,
          area_name_en: dataFLS?.area_name_en || "",
          area_name_ar: dataFLS?.area_name_ar || "",
          area_id: dataFLS?.area_id || null,
          route_id: dataFLS?.route_id || null,
          add_detail: dataFLS?.formatted_address || "",
          add_latitude: coords.lat,
          add_longitude: coords.lng,
        })) || [];

      await dispatch(updateMosqueData(mosqueDataWithAddress));

      // Optional: short delay ensures state sync before route change
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  };

  const handleFlow = (flow: any) => {
    dispatch(updateCurrentAddress(null));
    dispatch(updateCurrentFlow(flow));
    dispatch(updateMosqueData([]));
    setActive(flow);
  };

  const geocodeLocation = (name: string, setMapCenter: Function) => {
    if (typeof window !== "undefined" && window.google) {
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ address: name }, (results, status) => {
        if (status === "OK" && results && results[0]) {
          const location = results[0].geometry.location;
          setMapCenter({ lat: location.lat(), lng: location.lng() });
        } else {
          console.error("Geocode failed:", status);
        }
      });
    }
  };

  const filteredCities = selectedCountry
    ? cities.filter((c: any) => c.city_country_id === selectedCountry.id)
    : [];

  // new address API call
  const addAddresses = async (data: any) => {
    try {
      setLoading(true);
      const payload = {
        add_area: data?.area_id,
        add_city: data?.city_id,
        add_country: data?.country_id,
        add_detail: data?.formatted_address ?? data?.name,
        add_floor: "1",
        add_latitude: coords.lat.toString(),
        add_longitude: coords.lng.toString(),
        add_name: data?.area_name_en,
        add_street_name: "0",
        add_type: 2279,
        apartment_no: "Apartment No: 3344",
        building_name: "my building",
        floor_no: "Floor No: 2",
        user_id: auth.user?.user_id,
      };

      console.log("payload", payload);

      const res = await API.addNewAddresses(payload);
      console.log("response addNewAddresses:", res.data);
      if (res.data.Code == 200) {
        dispatch(updateUserAddresses(res.data?.rows || []));
        // Find the newly added address
        const current = res.data?.rows[res.data?.rows.length - 1];
        console.log("current address found", current);

        if (current) {
          dispatch(updateCurrentAddress(current));
        }
        toast({
          title: "Success!",
          description: "Addresses added successfully.",
          variant: "success",
          isOutline: true,
        });
      }
    } catch (err: any) {
      console.error("Error addNewAddresses:", err);
      toast({
        title: "Error!",
        description: "Failed to addNewAddresses.",
        variant: "error",
        isOutline: true,
      });
    } finally {
      setLoading(false);
    }
  };

  // Function to send coordinates to API
  const sendCoordinatesToFLS = async (coords: { lat: number; lng: number }) => {
    if (coords.lat && coords.lng) {
      API.sendCoordinatesToFLS(coords.lat.toString(), coords.lng.toString())
        .then((response: any) => {
          console.log("FLS details:", response);

          // setRouteDetails(response.data); // put into state
          if (response?.data?.error === false) {
            const currentAddress = {
              ...response?.data,
              add_latitude: coords?.lat,
              add_longitude: coords?.lng,
              add_type: auth?.currentFlow == "home" ? 1 : 2,
            };
            setDataFLS(currentAddress);
            dispatch(updateCurrentAddress(currentAddress));
            setCoords(coords);
            toast({
              title: "Success!",
              description:
                response?.data?.message_en ||
                "Your action was completed successfully.",
              variant: "success",
            });
          } else {
            setDataFLS(null);
            toast({
              title: "Error!",
              description:
                response?.data?.message_en || "Failed to fetch route details.",
              variant: "error",
            });
          }
        })
        .catch((error) => {
          console.error("Error fetching route details:", error);
          toast({
            title: "Error!",
            description: "Failed to fetch route details.",
            variant: "error",
          });
        });
    }
  };

  // Function to send coordinates to API
  const sendCoordinatesToBLS = async (coords: { lat: number; lng: number }) => {
    if (coords.lat && coords.lng) {
      API.sendCoordinatesToBLS(coords.lat.toString(), coords.lng.toString())
        .then((response: any) => {
          if (response?.status === 200) {
            // setMosqueData(response?.data?.message);
            dispatch(updateMosqueData(response?.data?.message));
          }
        })
        .catch((error) => {
          console.error("Error fetching CoordinatesToBLS details:", error);
          toast({
            title: "Error!",
            description: "Failed to fetch CoordinatesToBLS details.",
            variant: "error",
          });
        });
    }
  };

  // // Function to send coordinates to API
  // const sendCoordinatesToBLS = async (coords: { lat: number; lng: number }) => {
  //   if (coords.lat && coords.lng) {
  //     API.sendCoordinatesToBLS(coords.lat.toString(), coords.lng.toString())
  //       .then((response: any) => {
  //         console.log("BLS details:", response?.data?.message,"dataFLS", dataFLS );
  //         if (response?.status === 200) {
  //           setMosqueData(response?.data?.message || []);
  //           dispatch(updateMosqueData(response?.data?.message));
  //         }
  //       })
  //       .catch((error) => {
  //         console.error("Error fetching CoordinatesToBLS details:", error);
  //         toast({
  //           title: "Error!",
  //           description: "Failed to fetch CoordinatesToBLS details.",
  //           variant: "error",
  //         });
  //       });
  //   }
  // };

  const handleLocationChange = async (coords: { lat: number; lng: number }) => {
    console.log("coords", coords, "active", active);
    if (active === "home") {
      await sendCoordinatesToFLS(coords);
    } else {
      await sendCoordinatesToFLS(coords);
      await sendCoordinatesToBLS(coords);
    }
    setMapCenter(coords);
  };

  // New function to handle reverse geocoding with Nominatim
  const getGeocodedAddress = async (coords: {
    lat: number;
    lng: number;
  }): Promise<any> => {
    const geocodingUrl = `https://nominatim.openstreetmap.org/reverse?lat=${coords.lat}&lon=${coords.lng}&format=jsonv2`;
    const response = await fetch(geocodingUrl);
    const data = await response.json();
    console.log("Reverse geocoded data:", data);
  };

  return (<>
  {loading && <Loader loading={loading} />}
    <div className="">
      {/* {(auth?.user?.add_address == 1 &&
        auth?.user?.user_type == "home" &&
        products.length < 1) ||
      (auth.user == null && !products.length) ? ( */}
      {true ? (
        <div className="container pt-0">
          {/* Toggle buttons */}
          <div className="flex justify-center items-center pt-1">
            <div className="flex bg-white px-5 py-2 rounded-xl border shadow">
              <button
                onClick={() => handleFlow("home")}
                className={`px-6 py-2 rounded-md flex gap-2 ${
                  active === "home" ? "bg-secondary text-white" : "bg-white"
                }`}
              >
                <IoMdHome size={20} />
                Home
              </button>
              {companySetting?.enable_mosque == 1 ? (
                <button
                  onClick={() => handleFlow("mosque")}
                  className={`px-6 py-2 rounded-md flex gap-2 ${
                    active === "mosque" ? "bg-secondary text-white" : "bg-white"
                  }`}
                >
                  <LiaMosqueSolid size={20} />
                  Mosque
                </button>
              ) : (
                ""
              )}
            </div>
          </div>

          {/* Choose Location */}
          {!showLocation && (
            <div className="mt-6 text-center">
              <ButtonSecondary
                onClick={() => setShowLocation(true)}
                className="bg-secondary text-white rounded-full text-md "
                sizeClass="py-2 px-44"
              >
                Choose Location
              </ButtonSecondary>
            </div>
          )}

          {/* If user clicks "Choose Location" */}
          {showLocation && (
            <div className="mt-3">
              <div className=" text-center text-lg font-medium mb-6">
                <div className="flex items-center justify-center pt-4 m-0 p-0 ">
                  <div className="relative w-[600px]">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search Your City"
                      className="w-full rounded-full text-md outline-none bg-white focus:border-gray border dark:bg-neutral-400 focus:ring-0 shadow-lg"
                    />
                    <IoSearch
                      size={30}
                      className="absolute right-4 font-bold text-neutral-50 bg-secondary rounded-full p-1 top-1/2 transform -translate-y-1/2 cursor-pointer"
                      onClick={() => {
                        if (searchQuery)
                          geocodeLocation(searchQuery, setMapCenter);
                      }}
                    />
                  </div>
                </div>
              </div>
              {active == "home" ? (
                <div className="flex gap-5 items-center justify-center">
                  {/* Step 1: Select Country */}
                  {/* {!selectedCountry && (
                    <div className="flex gap-5 items-center justify-center">
                      <h4>City: {dataFLS?.cityname_en}</h4>
                      <h4>Area: {dataFLS?.area_name_en}</h4>
                      <h4>Country: {dataFLS?.country_en}</h4>
                      {!dataFLS && (
                        <>
                          <select
                            className="pl-6 pr-10 py-2 rounded-full bg-white border shadow"
                            onChange={(e) => {
                              const country =
                                countries.find(
                                  (c) => c.id === Number(e.target.value)
                                ) || null;
                              setSelectedCountry(country);
                            }}
                          >
                            <option value="">-- Select Country --</option>
                            {countries.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </>
                      )}
                    </div>
                  )} */}

                  {/* Step 2: Select City */}
                  {/* {selectedCountry && !selectedCity && (
                    <div className="flex gap-5 items-center justify-center">
                      <h4>City:</h4>
                      <h4>Area:</h4>
                      <h4>City:</h4>
                      <select
                        className="pl-6 pr-10 py-2 rounded-full bg-white border shadow"
                        onChange={(e) => {
                          const city =
                            filteredCities.find(
                              (c: any) => c.city_id === Number(e.target.value)
                            ) || null;
                          setSelectedCity(city);
                        }}
                      >
                        <option value="">-- Select City --</option>
                        {filteredCities.map((city: any) => (
                          <option key={city.city_id} value={city.city_id}>
                            {city.city_title_en}
                          </option>
                        ))}
                      </select>
                    </div>
                  )} */}

                  {/* Step 3: Proceed */}
                  {dataFLS && (
                    <div className="flex gap-5 items-center justify-center">
                      <h4>
                        City:{" "}
                        <span>
                          {dataFLS
                            ? dataFLS?.cityname_en
                            : selectedCity?.city_title_en}
                        </span>
                      </h4>
                      <h4>
                        Area:{" "}
                        <span>
                          {dataFLS
                            ? dataFLS?.area_name_en
                            : areas.find(
                                (a: any) =>
                                  a.area_city_id === selectedCity.city_id
                              )?.area_code || "N/A"}
                        </span>
                      </h4>
                    </div>
                  )}
                  {dataFLS && (
                    <ButtonSecondary
                      sizeClass="py-2 px-10"
                      className="bg-secondary text-white hover:bg-secondary/80"
                      onClick={() => {
                        if (dataFLS) {
                          handleProceed(dataFLS);
                        }
                      }}
                    >
                      Proceed
                    </ButtonSecondary>
                  )}
                </div>
              ) : (
                ""
              )}

              {/* Map always shows once location step starts */}
              <div className="p-4">
                <GoogleMapComponent
                  center={mapCenter}
                  onLocationChange={handleLocationChange}
                  mosqueData={auth?.mosqueData}
                  activeTab={active}
                  proceed={handleProceed}
                />
              </div>
            </div>
          )}
        </div>
      ) : (
        ""
      )}
    </div>
  </>);
}
