import { Fraunces, Figtree } from "next/font/google";
import "./globals.css";
import "./extras.css";
import SocialDock from "../components/SocialDock";
import { BRAND } from "../lib/data";
const display = Fraunces({ subsets: ["latin"], variable: "--display" });
const body = Figtree({ subsets: ["latin"], variable: "--body" });
export const metadata = {
  title: "Midhula Farm Hut | Fish and shrimp farm",
  description: "Live fish, shrimp, eggs and seed from Midhula Farm Hut. Order on WhatsApp.",
};
export default function RootLayout({ children }) {
  const wa = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent("Hi, I want to order from Midhula Farm Hut.")}`;
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        {children}
        <SocialDock whatsapp={wa} instagram={BRAND.instagram} />
      </body>
    </html>
  );
}