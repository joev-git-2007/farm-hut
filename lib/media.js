import fs from "fs";
import path from "path";
// Lists files dropped into /public/<dir>. Runs on the server at build/request time.
export function listMedia(dir, exts) {
  try {
    return fs
      .readdirSync(path.join(process.cwd(), "public", dir))
      .filter((f) => exts.includes(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `/${dir}/${encodeURIComponent(f)}`);
  } catch {
    return [];
  }
}
export const IMAGE_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];
export const VIDEO_EXTS = [".mp4", ".webm"];