/** @module cloudinary — URL builders for HLS and progressive MP4 delivery */

export interface CloudinaryVideoConfig {
  cloudName: string;
  publicId: string;
}

/** Build a Cloudinary HLS adaptive streaming URL using sp_auto */
export function hlsUrl({ cloudName, publicId }: CloudinaryVideoConfig): string {
  return `https://res.cloudinary.com/${cloudName}/video/upload/sp_auto/${publicId}.m3u8`;
}

/** Build a progressive MP4 URL (baseline comparison) */
export function mp4Url({ cloudName, publicId }: CloudinaryVideoConfig): string {
  return `https://res.cloudinary.com/${cloudName}/video/upload/${publicId}.mp4`;
}

/** Build a poster thumbnail from a time-offset frame */
export function posterUrl(
  { cloudName, publicId }: CloudinaryVideoConfig,
  offsetSeconds = 2
): string {
  return `https://res.cloudinary.com/${cloudName}/video/upload/so_${offsetSeconds},pg_1/${publicId}.jpg`;
}

/** Build a sprite thumbnail for scrubbing (every N seconds) */
export function thumbnailSpriteUrl(
  { cloudName, publicId }: CloudinaryVideoConfig,
  intervalSeconds = 5
): string {
  return `https://res.cloudinary.com/${cloudName}/video/upload/sp_${intervalSeconds}s/${publicId}.jpg`;
}
