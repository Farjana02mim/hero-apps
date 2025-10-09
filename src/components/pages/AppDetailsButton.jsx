// src/components/AppDetailsButton.jsx
import React, { useState, useEffect } from 'react';
import { installedList, loadInstalled, uninstalledFromWishlist } from '../utils/localStorage';

const AppDetailsButton = ({ app }) => {
  const [installed, setInstalled] = useState(false);

  // Initial installed state load
  useEffect(() => {
    const installedApps = loadInstalled();
    const isInstalled = installedApps.some(a => a.id === app.id);
    setInstalled(isInstalled);
  }, [app.id]);

  const handleInstall = () => {
    installedList(app); // Adds to wishlist & installed
    setInstalled(true);
  };

  const handleUninstall = () => {
    uninstalledFromWishlist(app.id); // Removes from wishlist & installed
    setInstalled(false);
  };

  return (
    <button
      onClick={installed ? handleUninstall : handleInstall}
      className='btn bg-gradient-to-r from-[#00D390] to-[#00D390] text-white'
      disabled={installed} // Disable if installed
    >
      {installed ? 'Uninstall' : `Install Now (${app.size} MB)`}
    </button>
  );
};

export default AppDetailsButton;
