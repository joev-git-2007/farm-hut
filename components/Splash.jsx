"use client";
import { useEffect, useState } from "react";
import "../app/splash.css";

// Opening animation: logo fades in, holds, then zooms in as the page appears.
// Runs on CSS alone; the timer only removes the overlay afterwards.
export default function Splash({ logo }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 3700);
    return () => clearTimeout(t);
  }, []);
  if (done || !logo) return null;
  return (
    <div className="splash" aria-hidden="true">
      <img src={logo} alt="" />
    </div>
  );
}