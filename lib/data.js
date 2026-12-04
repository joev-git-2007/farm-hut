// EDIT THIS FILE: swap placeholders with real Instagram assets.
// Put images in /public/images and set src: "/images/yourfile.jpg"
export const BRAND = {
  name: "Midhula Farm Hut",
  tagline: "Live fish and shrimp, raised with care.",
  whatsapp: "919999999999", // TODO: real number, country code, no +
  instagram: "https://www.instagram.com/midhula_farm_hut/",
  logo: "/images/logo.jpg",
  heroImage: "/images/hero.svg",
};
export const STOCK = [
  { name: "Freshwater fish", note: "Healthy fingerlings and grown fish for ponds and tanks.", src: "/images/WhatsApp Image 2026-12-03 at 9.48.25 PM.jpeg", tone: "#D01E8A" },
  { name: "Shrimp", note: "Hardy stock, checked before every dispatch.", src: "/images/WhatsApp Image 2026-12-03 at 9.49.07 PM.jpeg", tone: "#2FB344" },
  { name: "Eggs and seed", note: "From our own breeding tanks.", src: "/images/eggs.jpeg", tone: "#D01E8A" },
];
export const CYCLE = [
  { t: "Breeding", d: "Selected pairs in clean breeding tanks." },
  { t: "Eggs", d: "Watched daily until they hatch." },
  { t: "Fry", d: "Fed small and often in nursery tanks." },
  { t: "Grow-out", d: "Moved to larger ponds as they size up." },
  { t: "Ready to sell", d: "Graded, counted, packed for you." },
];
export const GALLERY = ["fish","shrimp","eggs","hero","eggs","fish"].map((n, i) => ({ src: `/images/${n}.svg`, alt: `Sample farm photo ${i + 1}` })) ;  // replace with real posts