import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Kolkata",
});

/** Current time in Pune (IST), refreshed every 20 seconds. */
export function useLocalTime(): string {
  const [time, setTime] = useState(() => formatter.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(formatter.format(new Date())), 20_000);
    return () => clearInterval(id);
  }, []);
  return time;
}
