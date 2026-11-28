/**
 * Image loader:
 *  - Unsplash placeholders are resized by Unsplash's own CDN (imgix params);
 *  - local files (/public/work/...) go through Next.js image optimization.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const q = quality || 75;
  if (src.startsWith("https://images.unsplash.com")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(q));
    url.searchParams.set("auto", "format");
    return url.toString();
  }
  // static hosting (GitHub Pages): local files are served as-is
  return `${src}?w=${width}`;
}
