"use client";

import {
  useJsApiLoader,
  GoogleMap,
  StreetViewPanorama,
} from "@react-google-maps/api";
import { useState, useEffect } from "react";

const containerStyle = {
  width: "100%",
  height: "100vh",
};

// Generate random coordinates
const getRandomLatLng = () => {
  const lat = Math.random() * 180 - 90; // -90 → 90
  const lng = Math.random() * 360 - 180; // -180 → 180
  return { lat, lng };
};

export default function RandomStreetView() {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
  });

  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [loading, setLoading] = useState(false);

  // Try to find a valid Street View location
  const loadRandomStreetView = () => {
    if (!isLoaded) return;

    setLoading(true);

    const streetViewService = new google.maps.StreetViewService();
    const random = getRandomLatLng();

    // Search within 50km radius
    streetViewService.getPanorama(
      { location: random, radius: 50000 },
      (data, status) => {
        if (status === google.maps.StreetViewStatus.OK) {
          setLocation(data!.location!.latLng!.toJSON());
        } else {
          // Retry until we find a valid panorama
          loadRandomStreetView();
        }
        setLoading(false);
      },
    );
  };

  useEffect(() => {
    if (isLoaded) loadRandomStreetView();
  }, [isLoaded]);

  if (!isLoaded) return <p>Loading Google Maps API...</p>;
  if (loading) return <p>Loading random Street View...</p>;

  return (
    <div>
      {location && (
        <GoogleMap mapContainerStyle={containerStyle} id="exmaple" zoom={7}>
          <StreetViewPanorama
            options={{
              position: location,
              pov: { heading: 100, pitch: 0 },
              zoom: 1,
            }}
            visible={true}
          />
        </GoogleMap>
      )}

      <div className="mt-4 flex justify-center fixed w-full bottom-4 z-50">
        <button
          onClick={loadRandomStreetView}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer shadow"
        >
          🎲 New Random Street View
        </button>
      </div>
    </div>
  );
}
