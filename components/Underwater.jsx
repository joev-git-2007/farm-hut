// Pure CSS underwater scene. No client JS. Values are fixed so server and browser match.
const BUBBLES = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53 + 7) % 100, size: 6 + ((i * 7) % 14), dur: 10 + ((i * 5) % 9), delay: -((i * 3) % 14), drift: ((i % 5) - 2) * 10,
}));
const FISH = [
  { top: 20, dur: 46, delay: -10, scale: 1, flip: false, op: 0.2 },
  { top: 46, dur: 62, delay: -34, scale: 0.65, flip: true, op: 0.15 },
  { top: 68, dur: 78, delay: -20, scale: 1.3, flip: false, op: 0.1 },
];
const Fish = () => (
  <svg viewBox="0 0 72 40" width="72" height="40" fill="currentColor" aria-hidden="true">
    <path d="M0 20C14 3 36 3 52 20 36 37 14 37 0 20Z" /><path d="M50 20 72 4 66 20 72 36Z" />
  </svg>
);
export default function Underwater({ bubbles = 18, fish = 3, weed = false }) {
  return (
    <div className="uw" aria-hidden="true">
      <div className="rays" /><div className="rays r2" />
      {FISH.slice(0, fish).map((f, i) => (
        <div key={i} className={`swimmer ${f.flip ? "rtl" : ""}`} style={{ top: `${f.top}%`, "--d": `${f.dur}s`, animationDelay: `${f.delay}s`, opacity: f.op }}>
          <div className="bob" style={{ transform: `scale(${f.scale}) ${f.flip ? "scaleX(-1)" : ""}`, animationDelay: `${i * -1.3}s` }}><Fish /></div>
        </div>
      ))}
      {BUBBLES.slice(0, bubbles).map((b, i) => (
        <span key={i} className="bub" style={{ left: `${b.left}%`, width: b.size, height: b.size, "--d": `${b.dur}s`, "--x": `${b.drift}px`, animationDelay: `${b.delay}s` }} />
      ))}
      {weed && (
        <svg className="weed" viewBox="0 0 1200 160" preserveAspectRatio="none">
          {[60, 150, 260, 880, 990, 1100].map((x, i) => (
            <path key={x} d={`M${x} 160C${x - 18} 110 ${x + 18} 70 ${x} ${i % 2 ? 20 : 40}`} style={{ animationDelay: `${i * -0.9}s` }} />
          ))}
        </svg>
      )}
    </div>
  );
}