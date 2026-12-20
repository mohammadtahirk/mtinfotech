'use client';
import { useEffect, useState } from 'react';

export default function LiveClock({ className = '' }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: 'Asia/Kolkata',
        }).format(new Date());
        setTime(formatted.toUpperCase());
      } catch {
        setTime('IST');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {time ? `${time} IST` : 'IST · INDIA'}
    </span>
  );
}
