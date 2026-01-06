import { useEffect, useState } from 'react';

const useCurrentDate = (interval = null) => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    if (!interval) return;

    const timer = setInterval(() => {
      setDate(new Date());
    }, interval);

    return () => clearInterval(timer);
  }, [interval]);

  const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
  const monthName = date.toLocaleDateString('en-US', { month: 'long' });
  const shortMonth = date.toLocaleDateString('en-US', { month: 'short' });

  return {
    date,
    dayName,
    monthName,
    shortMonth,
    day: date.getDate(),
    year: date.getFullYear(),
    time: date.toLocaleTimeString('en-US'),
  };
};

export default useCurrentDate;
