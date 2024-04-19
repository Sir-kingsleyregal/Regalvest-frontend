import React, { useState, useEffect } from 'react';

const useCountdownTimer = (initialTimeInSeconds, startCounting) => {
  const [remainingTime, setRemainingTime] = useState(initialTimeInSeconds);

  useEffect(() => {
    let interval;

    if (startCounting) {
      interval = setInterval(() => {
        setRemainingTime((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [startCounting]); // Run the effect whenever startCounting changes

  const calculateTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    const formattedTime = `${minutes.toString().padStart(2, '0')} : ${seconds.toString().padStart(2, '0')}`;
    return formattedTime;
  };

  return {
    remainingTime,
    formattedTime: calculateTime(remainingTime),
  };
};

export default useCountdownTimer;
