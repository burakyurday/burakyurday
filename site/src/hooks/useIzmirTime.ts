import { useEffect, useState } from 'react';

function formatIzmirTime(showSeconds: boolean): string {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'Europe/Istanbul',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };

  if (showSeconds) {
    options.second = '2-digit';
  }

  return new Intl.DateTimeFormat('tr-TR', options).format(new Date());
}

export function useIzmirTime(showSeconds = false): string {
  const [time, setTime] = useState<string>(() => formatIzmirTime(showSeconds));

  useEffect(() => {
    setTime(formatIzmirTime(showSeconds));
    const intervalMs = showSeconds ? 1000 : 15000;
    const id = window.setInterval(() => {
      setTime(formatIzmirTime(showSeconds));
    }, intervalMs);

    return () => {
      window.clearInterval(id);
    };
  }, [showSeconds]);

  return time;
}
