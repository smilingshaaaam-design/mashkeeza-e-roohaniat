import { readFile, writeFile, rename } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const images = fileURLToPath(new URL('../public/images/', import.meta.url));
const require = createRequire(import.meta.url);
const nextRequire = createRequire(require.resolve('next/package.json'));

export async function prepareApprovedHD() {
  const sharp = nextRequire('sharp');
  const read = name => readFile(join(images, name), 'utf8');
  const data = /data:image\/(?:jpeg|webp);base64,([A-Za-z0-9+/=]+)/;
  const original = await read('approved-card-sky.svg');
  const match = original.match(data);
  if (!match) throw new Error('Approved sky raster not found');
  const upscale = async input => {
    const meta = await sharp(input).metadata();
    return sharp(input)
      .resize(meta.width * 2, meta.height * 2, { kernel: 'lanczos3' })
      .sharpen({ sigma: 0.65, m1: 0.15, m2: 0.35 })
      .webp({ quality: 94, effort: 4 })
      .toBuffer();
  };
  const [sky, footer] = await Promise.all([
    upscale(Buffer.from(match[1], 'base64')),
    upscale(await readFile(join(images, 'mashkeeza-parchment-footer.webp')))
  ]);
  const tasks = [
    ['approved-card-sky-hd.svg', sky],
    ['approved-footer-sky-hd.svg', sky],
    ['mashkeeza-parchment-footer-hd.svg', footer]
  ];
  for (const [name, raster] of tasks) {
    const template = await read(name);
    if (!data.test(template)) throw new Error('Missing raster in ' + name);
    const output = template.replace(data, 'data:image/webp;base64,' + raster.toString('base64'));
    const path = join(images, name);
    await writeFile(path + '.tmp', output);
    await rename(path + '.tmp', path);
  }
  console.log('[approved HD] Original raster assets upscaled 2x; SVG geometry, original stars and footer links unchanged.');
}
