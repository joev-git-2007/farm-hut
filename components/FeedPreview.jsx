"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// A row of tiles. One tile swaps to the next picture every few seconds.
export default function FeedPreview({ images }) {
  const n = images.length;
  const tiles = Math.min(4, n);
  const [s, setS] = useState({ shown: Array.from({ length: tiles }, (_, k) => k), next: tiles, tick: 0 });

  useEffect(() => {
    if (n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setS((p) => {
        const shown = [...p.shown];
        shown[p.tick % tiles] = p.next % n;
        return { shown, next: p.next + 1, tick: p.tick + 1 };
      });
    }, 2400);
    return () => clearInterval(id);
  }, [n, tiles]);

  return (
    <div className="feed">
      {s.shown.map((idx, t) => (
        <Link key={t} href="/gallery" className="ftile" aria-label="Open gallery">
          <img key={idx} src={images[idx]} alt="" loading="lazy" />
        </Link>
      ))}
      <Link href="/gallery" className="fnext" aria-label="Open the full gallery">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
      </Link>
    </div>
  );
}