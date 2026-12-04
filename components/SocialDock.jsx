const WA = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
    <path d="M9 8.6c0 3.4 2.9 6.2 6.3 6.2l1-1.5-1.9-.9-.9.8c-1-.4-1.9-1.3-2.3-2.3l.8-.9-.9-1.9z" fill="currentColor" stroke="none" />
  </svg>
);
const IG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
  </svg>
);
export default function SocialDock({ whatsapp, instagram }) {
  return (
    <aside className="dock" aria-label="Contact us">
      <a className="wa" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">{WA}<span>WhatsApp</span></a>
      <a className="ig" href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Open Instagram">{IG}<span>Instagram</span></a>
    </aside>
  );
}