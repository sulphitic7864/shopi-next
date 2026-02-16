"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  GoogleMap,
  Marker,
  Circle,
  InfoWindow,
  useJsApiLoader,
} from "@react-google-maps/api";
import ButtonSecondary from "@/shared/Button/ButtonSecondary";
import mapMarker from "@/assets/map-marker.svg";
import { useToast } from "@/hooks/use-toast";
import { RootState } from "@/redux/rootReducer";
import { useSelector } from "react-redux";

const containerStyle = {
  width: "100%",
  height: "75vh",
  borderRadius: "12px",
};

const circleOptions: google.maps.CircleOptions = {
  strokeColor: "#4285F4",
  strokeOpacity: 0.6,
  strokeWeight: 2,
  fillColor: "#4285F4",
  fillOpacity: 0.15,
  clickable: false,
  draggable: false,
  editable: false,
  visible: true,
  zIndex: 1,
};

type Props = {
  center?: google.maps.LatLngLiteral;
  onLocationChange?: (coords: google.maps.LatLngLiteral) => void;
  proceed?: (data: any) => void;
  activeTab: string;
  mosqueData?: any;
};

const GoogleMapComponent: React.FC<Props> = ({
  center,
  onLocationChange,
  activeTab,
  mosqueData = [],
  proceed,
}) => {
  
  const companySetting = useSelector(
      (state: RootState) => state.auth?.companySetting
    );

  const apiKey = companySetting && companySetting?.gmap_api_key;
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
  });
  const [markerPosition, setMarkerPosition] = useState<
    google.maps.LatLngLiteral | undefined
  >(undefined);
  const [accuracy, setAccuracy] = useState<number>(500);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedMosque, setSelectedMosque] = useState<any>(null);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<google.maps.Map | null>(null);
  const boundsInitialized = useRef(false);

  console.log("companySetting", companySetting)

  // Initialize user location
  useEffect(() => {
    if (!isLoaded) return;

    if (center) {
      setMarkerPosition(center);
    } else {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          setMarkerPosition(coords);
          setAccuracy(Math.min(Math.max(pos.coords.accuracy, 50), 1000));
          onLocationChange?.(coords);
        },
        () => {
          const fallback = { lat: 0, lng: 0 };
          setMarkerPosition(fallback);
          setAccuracy(400);
          onLocationChange?.(fallback);
        }
      );
    }
  }, [isLoaded, center, onLocationChange]);

  // ✅ Simplified and more reliable mosque bounds initialization
  const initializeMosqueBounds = useCallback(() => {
    if (
      mapRef.current &&
      window.google &&
      activeTab === "mosque"
    ) {

      const bounds = new window.google.maps.LatLngBounds();

      // Add all mosque positions to bounds
      mosqueData.forEach((m: any) => {
        if (m.lat && m.lon) bounds.extend({ lat: m.lat, lng: m.lon });
      });

      // Add user position if available
      if (markerPosition) bounds.extend(markerPosition);

      if (!bounds.isEmpty()) {
        mapRef.current.fitBounds(bounds, 50); // 50px padding
        boundsInitialized.current = true;
      }
    }
  }, [activeTab, mosqueData, markerPosition]);

  // ✅ Handle map load
  const handleMapLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
    setMapReady(true);
  }, []);

  // ✅ Main effect for handling tab changes and data updates
  useEffect(() => {
    if (!mapRef.current || !isLoaded) return;

    if (activeTab === "mosque") {
      // Reset bounds initialization flag
      boundsInitialized.current = false;
      
      // Use a slightly longer delay to ensure everything is ready
      const timer = setTimeout(() => {
        initializeMosqueBounds();
      }, 500);

      return () => clearTimeout(timer);
    }

    if (activeTab === "home" && markerPosition && !isDragging) {
      mapRef.current.panTo(markerPosition);
      mapRef.current.setZoom(15);
    }
  }, [
    activeTab,
    isLoaded,
    markerPosition,
    isDragging,
    initializeMosqueBounds,
    mosqueData
  ]);

  // ✅ Additional effect to handle mosque data updates while in mosque tab
  useEffect(() => {
    if (activeTab === "mosque" && mapRef.current) {
      
      const timer = setTimeout(() => {
        initializeMosqueBounds();
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [mosqueData, activeTab, initializeMosqueBounds]);

  // ✅ Effect to handle case when user switches to mosque tab before data loads
  useEffect(() => {
    if (activeTab === "mosque" && mapRef.current && mosqueData?.length === 0) {
      
      // If no mosque data but we have user location, at least center on user
      if (markerPosition) {
        mapRef.current.panTo(markerPosition);
        mapRef.current.setZoom(15);
      }
    }
  }, [activeTab, markerPosition]);

  // Marker drag handlers
  const handleDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleDragEnd = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (e.latLng) {
        const coords = { lat: e.latLng.lat(), lng: e.latLng.lng() };
        setMarkerPosition(coords);
        onLocationChange?.(coords);
      }
      setIsDragging(false);
    },
    [onLocationChange]
  );

  // Mosque marker handlers
  const handleMosqueClick = useCallback((mosque: any) => {
    console.log("Mosque clicked:", mosque);
    setSelectedMosque(mosque);
  }, []);

  const handleInfoWindowClose = useCallback(() => {
    setSelectedMosque(null);
  }, []);

  const handleProceed = useCallback(() => {
    if (selectedMosque) {
      proceed?.(selectedMosque);
    }
  }, [selectedMosque]);

  if (loadError) {
    return (
      <div className="text-center py-6 text-red-600">
        Error loading Google Maps: {loadError.message}
      </div>
    );
  }

  if (!isLoaded) {
    return <div className="text-center py-6">Loading Map...</div>;
  }

  return (
    <div className="relative">
      {!mapReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-80 z-10 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Initializing map...</p>
          </div>
        </div>
      )}

      <GoogleMap
        mapContainerStyle={containerStyle}
        center={markerPosition}
        zoom={15} // Default zoom for mosque tab
        onLoad={handleMapLoad}
        options={{
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
        }}
      >
        {/* User Location Marker (shown in both tabs) */}
        {markerPosition && (
          <>
            <Circle
              center={markerPosition}
              radius={accuracy}
              options={circleOptions}
            />
            <Marker
              position={markerPosition}
              icon={{
                url: mapMarker.src,
                scaledSize: new window.google.maps.Size(50, 50),
                anchor: new window.google.maps.Point(25, 50),
              }}
              draggable
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            />
          </>
        )}

        {/* Mosque Markers (shown only in mosque tab) */}
        {activeTab === "mosque" && mosqueData && (
          <>
            {mosqueData && mosqueData.map((mosque: any , index: number) => {
              if (!mosque.lat || !mosque.lon) {
                console.warn("Invalid mosque coordinates:", mosque);
                return null;
              }

              return (
                <Marker
                  key={`${mosque.lat}-${mosque.lon}-${index}`}
                  position={{ lat: mosque.lat, lng: mosque.lon }}
                  icon={{
                    url: 'https://berain.com.sa/oms/public/images/ic_mosque_pin.png',
                    scaledSize: new window.google.maps.Size(50, 50),
                    anchor: new window.google.maps.Point(25, 50),
                  }}
                  onClick={() => handleMosqueClick(mosque)}
                />
              );
            })}
          </>
        )}

        {/* Mosque InfoWindow */}
        {selectedMosque && (
          <InfoWindow
            position={{ lat: selectedMosque.lat, lng: selectedMosque.lon }}
            onCloseClick={handleInfoWindowClose}
          >
            <div dir="rtl" className="px-2 min-w-[200px]">
              <div className="mb-3">
                <h3 className="font-bold text-lg text-gray-800 mb-1">
                  {selectedMosque.name}
                </h3>
                <p className="text-sm text-gray-600 mb-1">
                  {selectedMosque?.vicinity}
                </p>
              </div>

              <div className="flex justify-center items-center mt-3 pt-3 border-t border-gray-200">
                <ButtonSecondary
                  onClick={handleProceed}
                  sizeClass="h-10 px-10"
                  className="bg-secondary hover:bg-secondary/80 text-white px-4 py-2 rounded text-sm font-medium transition-colors duration-200"
                >
                  Proceed
                </ButtonSecondary>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export default GoogleMapComponent;