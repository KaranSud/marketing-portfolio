// Static-export image loader. The build step (scripts/build-images.mjs) pre-makes every width and quality
// this returns, as AVIF files under /_i/, so images are served straight from the CDN with no on-demand work.
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (/^https?:\/\//.test(src)) return src;
  return `/_i/w${width}q${quality ?? 75}${encodeURI(src)}.avif`;
}
