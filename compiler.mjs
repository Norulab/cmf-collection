import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createCanvas, loadImage, ImageData } from '@napi-rs/canvas';
import { blankDoc, blankScreen, newNumber } from '@fmc/document/factory';
import { fromLegacy, newImageId, toLegacy } from '@fmc/document/doc';
import { defaultSim } from '@fmc/document/sources';
import { renderDoc } from '@fmc/render/render';
import { assertFlashable, assertWatchCompat, buildBin, decodePixels, encodePixels, fitForWatch, parseBin, screenBytes } from '@fmc/format';

const [work, output] = process.argv.slice(2);
const layout = JSON.parse(await readFile(join(work, 'layout.json'), 'utf8'));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
async function readPixels(name) {
  const image = await loadImage(join(work, `${name}.png`));
  const ctx = createCanvas(image.width, image.height).getContext('2d');
  ctx.drawImage(image, 0, 0);
  return ctx.getImageData(0, 0, image.width, image.height);
}
async function resource(name) {
  const px = await readPixels(name);
  return encodePixels(px.data, px.width, px.height, 4);
}
const doc = blankDoc(layout.name, await resource('thumb-main'), await resource('main'));
async function asset(name) {
  const id = newImageId();
  doc.images.set(id, { id, ...await resource(name) });
  return id;
}
doc.screens.push(blankScreen('aod', await asset('thumb-aod'), await asset('aod')));
for (const [style, row] of Object.entries(layout.rows)) {
  const screen = doc.screens[style === 'dim' ? 1 : 0];
  const glyphs = [];
  for (let i=0; i<10; i++) glyphs.push(await asset(`${style}-${i}`));
  const sources = style === 'date' ? [0x15,0x17] : [0x07,0x0b];
  for (const [part, source] of sources.entries()) {
    const layer = newNumber(glyphs);
    screen.layers.push({...layer, x: row.x + part * (row.w*2 + row.gap), y: row.y,
      meta: {...layer.meta, source, max: style === 'date' ? (part ? 31 : 12) : (part ? 59 : 23), w: row.w*2, h: row.h}});
  }
}
const file = buildBin(toLegacy(doc));
assert(file.length <= 1572864);
for (const device of ['watch_pro_2', 'watch_3_pro']) {
  const fitted = fitForWatch(file, device);
  assert.deepEqual(fitted.bin, file);
  assertFlashable(fitted.bin, device);
  await assertWatchCompat(fitted.bin, device, async () => null);
}
const parsed = parseBin(file);
assert.deepEqual(buildBin(parsed), file);
const reread = fromLegacy(parsed).doc;
assert.equal(reread.name, layout.name);
assert.deepEqual(reread.screens.map(s=>s.kind), ['main', 'aod']);
const cache = new Map();
for (const [id, resource] of reread.images) {
  const bitmap = createCanvas(resource.w, resource.h);
  bitmap.getContext('2d').putImageData(new ImageData(decodePixels(resource),resource.w,resource.h),0,0);
  cache.set(id,{bitmap});
}
const qa=[];
for (const [index,time] of layout.cases.entries()) {
  for (const mode of ['main','aod']) {
    const ctx = createCanvas(466,466).getContext('2d');
    const hits = renderDoc(ctx,reread,{assets:reread.images,cache},mode,{...defaultSim(),live:false,time:new Date(time).getTime()});
    assert.equal(hits.filter(h=>h.layer.kind==='number').length, mode==='main' ? 4 : 2);
    const actual=ctx.getImageData(0,0,466,466).data;
    const expected=await readPixels(`ref-${mode}-${index}`);
    for (let i=0;i<actual.length;i+=4) {
      for (let c=0;c<3;c++) {
        const shift=c===1 ? 2 : 3;
        const rgb565=Math.floor((expected.data[i+c]>>shift)*255/(255>>shift));
        if (actual[i+c] !== rgb565) throw new Error(`${mode} ${time}, pixel ${i/4}, channel ${c}: ${actual[i+c]} vs ${rgb565}`);
      }
      assert.equal(actual[i+3],255);
    }
    if (index===0 || (index===3 && mode==='main')) {
      const label=index===3 ? 'minuit' : (mode==='main' ? 'actif' : 'veille');
      await writeFile(join(output,'qa',`${label}.png`),ctx.canvas.toBuffer('image/png'));
    }
    qa.push({time,mode,pixels:actual.length/4,sha256_rgba:digest(actual)});
  }
}
await writeFile(join(output,layout.slug+'.bin'),file);
const proof={octets:file.length,sha256:digest(file),ressources:parsed.resources.length,
  memoire_ecrans:parsed.screens.map(s=>screenBytes(s,parsed.resources)),modes:reread.screens.map(s=>s.kind),rendus:qa};
await writeFile(join(output,'qa','compilation.json'),JSON.stringify(proof,null,2)+'\n');
console.log(proof.octets,proof.sha256,qa.length,'rendus vérifiés');
