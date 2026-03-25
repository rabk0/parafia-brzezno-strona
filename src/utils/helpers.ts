import type { GalleryDimensions } from './types';

export function getImageDimensions(url: string): Promise<GalleryDimensions> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () =>
      resolve({ width: img.width, height: img.height, src: img.src });
    img.onerror = error => reject(error);
    img.src = url;
  });
}
