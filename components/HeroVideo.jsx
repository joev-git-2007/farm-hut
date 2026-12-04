"use client";
import { useEffect, useRef, useState } from "react";

const FADE = 1.2; // seconds. Keep in sync with the 1.2s in extras.css (.stage video)

// Two <video> slots, created in the browser only. While one plays, the other
// preloads the next clip. Near the end of a clip the next one fades in on top.
export default function HeroVideo({ clips, poster }) {
  const a = useRef(null);
  const b = useRef(null);
  const [front, setFront] = useState(0);
  const [shown, setShown] = useState(false);
  const list = clips.join("|");

  useEffect(() => {
    if (!clips.length) return;
    const vs = [a.current, b.current];
    const s = { idx: 0, front: 0, fading: false };
    let timer;

    vs.forEach((v) => { v.muted = true; v.defaultMuted = true; v.playsInline = true; });
    const load = (v, k) => { v.src = clips[k % clips.length]; v.load(); };
    const play = (v) => {
      const p = v.play();
      if (p && p.catch) {
        p.catch((err) => {
          console.warn("[HeroVideo] play blocked:", err && err.name, v.currentSrc);
          const go = () => v.play().catch(() => {});
          v.addEventListener("canplay", go, { once: true });
          window.addEventListener("pointerdown", go, { once: true });
          window.addEventListener("scroll", go, { once: true });
        });
      }
    };

    vs[0].loop = clips.length === 1;
    load(vs[0], 0);
    if (clips.length > 1) load(vs[1], 1);
    vs[0].addEventListener("playing", () => setShown(true), { once: true });
    play(vs[0]);

    const swap = () => {
      if (s.fading || clips.length < 2) return;
      s.fading = true;
      const from = vs[s.front];
      const to = vs[1 - s.front];
      play(to);
      setFront(1 - s.front);
      timer = setTimeout(() => {
        from.pause();
        s.front = 1 - s.front;
        s.idx = (s.idx + 1) % clips.length;
        load(from, s.idx + 1); // preload the clip after the one now showing
        s.fading = false;
      }, FADE * 1000 + 150);
    };
    const onTime = (e) => {
      const v = e.currentTarget;
      if (v === vs[s.front] && v.duration && v.duration - v.currentTime <= FADE + 0.1) swap();
    };
    const onEnd = (e) => { if (e.currentTarget === vs[s.front]) swap(); };
    const onErr = (e) => console.error("[HeroVideo] cannot load:", e.currentTarget.currentSrc, "code", e.currentTarget.error && e.currentTarget.error.code);

    vs.forEach((v) => {
      v.addEventListener("timeupdate", onTime);
      v.addEventListener("ended", onEnd);
      v.addEventListener("error", onErr);
    });
    return () => {
      clearTimeout(timer);
      vs.forEach((v) => {
        v.removeEventListener("timeupdate", onTime);
        v.removeEventListener("ended", onEnd);
        v.removeEventListener("error", onErr);
        v.pause();
      });
    };
  }, [list]);

  return (
    <div className="stage">
      {poster && clips.length === 0 && <img className="poster" src={poster} alt="" />}
      {clips.length > 0 && (
        <>
          <video ref={a} className={shown && front === 0 ? "on" : ""} muted playsInline preload="auto" aria-hidden="true" />
          <video ref={b} className={shown && front === 1 ? "on" : ""} muted playsInline preload="auto" aria-hidden="true" />
        </>
      )}
      <div className="fade" />
    </div>
  );
}