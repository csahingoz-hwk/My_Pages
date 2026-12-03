// Renders several frames of one composition with a single bundle (much faster than repeated `remotion still`).
// usage: node tools/stills.mjs <compositionId> <outDir> <frame> [frame...]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';

const [id, outDir, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id});
console.log(id, `${composition.width}x${composition.height}`, composition.durationInFrames, 'frames');
for (const f of frames) {
  const output = path.join(outDir, `${id}-${String(f).padStart(5, '0')}.png`);
  await renderStill({composition, serveUrl, output, frame: Number(f)});
  console.log('wrote', output);
}
