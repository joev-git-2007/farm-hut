import Link from "next/link";
import { listMedia, IMAGE_EXTS } from "../../lib/media";
export const metadata = { title: "Gallery | Midhula Farm Hut" };

export default function Gallery() {
  const imgs = listMedia("gallery", IMAGE_EXTS);
  return (
    <main className="gal">
      <Link href="/" className="back">&larr; Back to home</Link>
      <h1>Gallery</h1>
      <p className="lead">Fish, shrimp, eggs and life at the farm.</p>
      {imgs.length ? (
        <div className="masonry">
          {imgs.map((s) => (
            <a key={s} href={s} target="_blank" rel="noopener noreferrer"><img src={s} alt="Midhula Farm Hut" loading="lazy" /></a>
          ))}
        </div>
      ) : (
        <p>No pictures yet. Add images to <code>public/gallery</code>.</p>
      )}
    </main>
  );
}