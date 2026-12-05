// Kernelcade Pocket 32 web core loader (SkyEmu GBA core, MIT; Cult-of-GBA BIOS, MIT).
// Works in the browser and in Node (for tests). Returns {load, keys, frame, screen, drain, ...}.
async function createPocket32Core(wasmBytesOrUrl) {
  let mem;
  const wasi = {
    clock_time_get(id, prec, out) {
      const ns = BigInt(Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) * 1e6));
      new DataView(mem.buffer).setBigUint64(out, ns, true); return 0;
    },
    fd_close() { return 0; },
    fd_seek() { return 70; },
    fd_write(fd, iovs, n, outp) {   // the core can print; count the bytes and ignore them
      const dv = new DataView(mem.buffer); let t = 0;
      for (let i = 0; i < n; i++) t += dv.getUint32(iovs + i * 8 + 4, true);
      dv.setUint32(outp, t, true); return 0;
    },
  };
  let bytes = wasmBytesOrUrl;
  if (typeof wasmBytesOrUrl === 'string') bytes = await (await fetch(wasmBytesOrUrl)).arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, { wasi_snapshot_preview1: wasi });
  const x = instance.exports; mem = x.memory;
  x._initialize();
  return {
    load(rom) { const p = x.p32_alloc(rom.length); new Uint8Array(mem.buffer, p, rom.length).set(rom); return !!x.p32_load(p, rom.length); },
    reset() { x.p32_reset(); },
    keys(k) { x.p32_keys(k); },
    frame() { x.p32_frame(); },
    screen() { return new Uint8ClampedArray(mem.buffer, x.p32_screen(), 240 * 160 * 4); },
    drain() { const n = x.p32_drain(); return new Int16Array(mem.buffer, x.p32_audio(), n * 2); },
    saveData() { const n = x.p32_save_size(); return n ? new Uint8Array(mem.buffer, x.p32_save_data(), n).slice() : null; },
    loadSave(d) { const p = x.p32_alloc(d.length); new Uint8Array(mem.buffer, p, d.length).set(d); return !!x.p32_load_save(p, d.length); },
  };
}
if (typeof module !== 'undefined') module.exports = { createPocket32Core };
