'use client';

import { useEffect, useState } from 'react';

export default function ManilaTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = () => setTime(new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()));
    format();
    const timer = window.setInterval(format, 30000);
    return () => window.clearInterval(timer);
  }, []);
  return <span>Manila {time ? time + ' PHT' : 'PHT'}</span>;
}
