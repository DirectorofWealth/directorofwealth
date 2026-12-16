import { useEffect, useState } from "react";
import { SITE } from "../data/site";

function formatTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: SITE.timeZone,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export default function LocalClock({ className = "", showLabel = true }) {
  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={className} title="Local time in Uyo, Akwa Ibom State, Nigeria">
      <span className="tabular-nums">{time}</span>
      {showLabel && <span className="ml-1">{SITE.timeZoneLabel}</span>}
    </span>
  );
}
