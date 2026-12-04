"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// One tile = two stacked image layers. The next picture is fully decoded
// first, then fades in on top of the old one. No blank flash.
function Tile({ src }) {
  const [L, setL] = useState({ a: src, b: src, top: 0 });

  useEffect(() => {
    const current = L.top === 0 ? L.a : L.b;
    if (src === current) return;
    let dead = false;
    const im = new window.Image();
    const done = () => {
      if (dead) return;
      setL((l) => (l.top === 0 ? { ...l, b: src, top: 1 } : { ...l, a: src, top: 0 }));
    };
    im.src = src;
    if (im.decode) im.decode().then(done, done);
    else im.onload = done;
    return () => { dead = true; };
  }, [src]);

  return (
    <Link href="/gallery" className="ftile" aria-label="Open gallery">
      <img className={L.top === 0 ? "top" : ""} src={L.a} alt="" />
      <img className={L.top === 1 ? "top" : ""} src={L.b} alt="" />
    </Link>
  );
}

export default function FeedPreview({ images }) {
  const n = images.length;
  // Always keep at least one picture hidden, so every swap shows something new.
  const tiles = n >= 5 ? 4 : Math.max(1, n - 1);
  const [s, setS] = useState({ shown: Array.from({ length: tiles }, (_, k) => k), next: tiles, tick: 0 });

  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => {
      setS((p) => {
        const shown = [...p.shown];
        let nx = p.next;
        for (let g = 0; g < n; g++) {
          const c = nx % n;
          nx++;
          if (!shown.includes(c)) { shown[p.tick % tiles] = c; break; }
        }
        return { shown, next: nx, tick: p.tick + 1 };
      });
    }, 3000);
    return () => clearInterval(id);
  }, [n, tiles]);

  return (
    <div className="feed" style={{ "--cols": tiles }}>
      {s.shown.map((idx, t) => <Tile key={t} src={images[idx]} />)}
      <Link href="/gallery" className="fnext" aria-label="Open the full gallery">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
      </Link>
    </div>
  );
}