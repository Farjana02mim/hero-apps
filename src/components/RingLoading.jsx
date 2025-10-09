import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { RingLoader } from "react-spinners";

const RingLoading = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => {
      setLoading(false);
    }, 700);

    return () => clearTimeout(timeout);
  }, [location]);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white z-50">
      <RingLoader color="#00D390" size={120} />
    </div>
  );
};

export default RingLoading;
