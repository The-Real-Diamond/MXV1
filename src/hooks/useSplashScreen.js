import { useState, useEffect } from 'react';

const useSplashScreen = (duration = 4000) => {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if splash screen has been shown in this session
    const splashShown = sessionStorage.getItem('splashShown');
    
    if (splashShown) {
      setShowSplash(false);
      setIsLoading(false);
      return;
    }

    // Set minimum loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const hideSplash = () => {
    setShowSplash(false);
    sessionStorage.setItem('splashShown', 'true');
  };

  return {
    showSplash: showSplash && isLoading,
    hideSplash
  };
};

export default useSplashScreen;