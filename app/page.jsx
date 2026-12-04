import "./underwater.css";
import Underwater from "../components/Underwater";
import Splash from "../components/Splash";
import HeroVideo from "../components/HeroVideo";
import FeedPreview from "../components/FeedPreview";
import { BRAND, STOCK, CYCLE } from "../lib/data";
import { listMedia, IMAGE_EXTS, VIDEO_EXTS } from "../lib/media";

const wa = (msg) => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`;
const igDM = `https://ig.me/m/${BRAND.instagram.split("/").filter(Boolean).pop()}`;
const Pic = ({ src, alt, tone }) =>
  src ? <img src={src} alt={alt} loading="lazy" /> :
  <div className="ph" style={{ "--tone": tone || "#D01E8A" }} role="img" aria-label={alt} />;

export default function Home() {
  const videos = listMedia("videos", VIDEO_EXTS);
  const gallery = listMedia("gallery", IMAGE_EXTS);
  const feed = gallery.length ? gallery : ["/images/fish.svg", "/images/shrimp.svg", "/images/eggs.svg", "/images/hero.svg"];

  return (
    <>
      <Splash logo={BRAND.logo} />
      <header className="nav">
        <a href="#top" className="brand">{BRAND.logo ? <img src={BRAND.logo} alt="" /> : null}{BRAND.name}</a>
        <nav>
          <a href="#stock">What we raise</a>
          <a href="#cycle">How we raise it</a>
          <a href="#feed">From the farm</a>
          <a className="btn sm" href={wa("Hi, I want to order from Midhula Farm Hut.")}>Order</a>
        </nav>
      </header>

      <main id="top">
        <HeroVideo clips={videos} poster={BRAND.heroImage} />

        <section className="intro">
          <Underwater bubbles={10} fish={1} />
          <div className="intro-in">
            <h1>From our tanks to your pond.</h1>
            <p>{BRAND.name} breeds and sells fish and shrimp, with eggs and seed from our own stock. {BRAND.tagline}</p>
            <div className="row">
              <a className="btn" href={wa("Hi, I want to ask about available stock.")}>Ask what is in stock</a>
              <a className="btn ghost" href="#stock">See what we raise</a>
            </div>
          </div>
          <svg className="waves" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 80 C240 20 480 140 720 80 S1200 20 1440 80 V200 H0Z" />
            <path d="M0 120 C240 60 480 180 720 120 S1200 60 1440 120 V200 H0Z" />
          </svg>
        </section>

        <section id="stock" className="sec">
          <h2>What we raise</h2>
          <div className="stock">
            {STOCK.map((s) => (
              <article key={s.name} className="item">
                <Pic src={s.src} alt={s.name} tone={s.tone} />
                <h3>{s.name}</h3>
                <p>{s.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="cycle" className="sec dark">
          <Underwater bubbles={9} fish={1} weed />
          <h2>How we raise it</h2>
          <p className="lead">Every batch follows the same path, so you know what you are buying.</p>
          <ol className="cycle">
            {CYCLE.map((c, i) => (
              <li key={c.t}><span>{i + 1}</span><h3>{c.t}</h3><p>{c.d}</p></li>
            ))}
          </ol>
        </section>

        <section id="feed" className="sec">
          <h2>From the farm</h2>
          <p className="lead">Fresh pictures from our tanks and ponds. Tap the arrow to see them all.</p>
          <FeedPreview images={feed} />
        </section>

        <section className="sec cta">
          <h2>Ready to order?</h2>
          <p>Tell us what you need and how much. We reply on WhatsApp or Instagram.</p>
          <div className="row">
            <a className="btn" href={wa("Hi, I want to order from Midhula Farm Hut.")}>Message on WhatsApp</a>
            <a className="btn ghost dk" href={igDM} target="_blank" rel="noopener noreferrer">Message on Instagram</a>
          </div>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} {BRAND.name}</footer>
    </>
  );
}