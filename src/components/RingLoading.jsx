import React, { useEffect, useState } from "react";
import { useNavigation, useLocation } from "react-router-dom";
import { RingLoader } from "react-spinners";

const RingLoading = () => {
  const navigation = useNavigation();
  const location = useLocation();
  const [manualLoading, setManualLoading] = useState(false);

  const isRouteLoading = navigation.state === "loading";

  useEffect(() => {
    if (!isRouteLoading) {
      setManualLoading(true);
      const timeout = setTimeout(() => setManualLoading(false), 500);
      return () => clearTimeout(timeout);
    }
  }, [location, isRouteLoading]);

  if (!isRouteLoading && !manualLoading) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white z-50 transition-opacity duration-300">
      <RingLoader color="#00D390" size={120} />
    </div>
  );
};

export default RingLoading;
