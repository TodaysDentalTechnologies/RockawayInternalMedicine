// Real sizes of blog pictures in /public, read when the site is built.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { imageMetadata } from 'astro/assets/utils';

export async function blogImageSizes(images: (string | undefined)[]) {
  const sizes: Record<string, { width: number; height: number }> = {};
  await Promise.all(
    images.map(async (src) => {
      if (!src) return;
      try {
        const { width, height } = await imageMetadata(await readFile(join(process.cwd(), 'public', src)), src);
        sizes[src] = { width, height };
      } catch {
        // The picture still shows; the page just can't hold its space before it loads.
      }
    }),
  );
  return sizes;
}
