import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const photoFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
const socialFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/social/*.jpg', { eager: true });

function toMap(files: Record<string, { default: ImageMetadata }>) {
  const map: Record<string, ImageMetadata> = {};
  for (const [path, mod] of Object.entries(files)) {
    const key = path.split('/').pop()!.replace(/\.jpg$/, '');
    map[key] = mod.default;
  }
  return map;
}

export const photos = toMap(photoFiles);
export const socialThumbs = toMap(socialFiles);

export interface ClientImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
}

/** Optimised WebP image data that can be passed as props into React islands. */
export async function clientImage(key: string, alt: string, widths = [480, 828, 1280]): Promise<ClientImage> {
  const meta = photos[key] ?? socialThumbs[key];
  if (!meta) throw new Error(`Unknown image key: ${key}`);
  const img = await getImage({ src: meta, widths, format: 'webp', quality: 72 });
  return {
    src: img.src,
    srcSet: img.srcSet.attribute,
    width: meta.width,
    height: meta.height,
    alt,
  };
}
