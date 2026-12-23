const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i += 1) {
    c = CRC_TABLE[(c ^ data[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function dosDateTime(date: Date): { time: number; date: number } {
  const year = Math.max(1980, date.getFullYear());
  const time =
    (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
  const day =
    ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, date: day };
}

function u16(view: DataView, offset: number, value: number) {
  view.setUint16(offset, value, true);
}

function u32(view: DataView, offset: number, value: number) {
  view.setUint32(offset, value, true);
}

export type ZipEntry = { name: string; data: Uint8Array };

export function zipStore(entries: ZipEntry[]): Blob {
  const now = dosDateTime(new Date());
  const encoded = entries.map((entry) => {
    const name = new TextEncoder().encode(entry.name);
    return { name, data: entry.data, crc: crc32(entry.data) };
  });

  let size = 0;
  for (const entry of encoded) {
    size += 30 + entry.name.length + entry.data.length;
    size += 46 + entry.name.length;
  }
  size += 22;

  const out = new Uint8Array(size);
  const view = new DataView(out.buffer);
  let offset = 0;
  const centrals: number[] = [];

  for (const entry of encoded) {
    centrals.push(offset);
    u32(view, offset, 0x04034b50);
    u16(view, offset + 4, 20);
    u16(view, offset + 6, 0x0800);
    u16(view, offset + 8, 0);
    u16(view, offset + 10, now.time);
    u16(view, offset + 12, now.date);
    u32(view, offset + 14, entry.crc);
    u32(view, offset + 18, entry.data.length);
    u32(view, offset + 22, entry.data.length);
    u16(view, offset + 26, entry.name.length);
    u16(view, offset + 28, 0);
    out.set(entry.name, offset + 30);
    out.set(entry.data, offset + 30 + entry.name.length);
    offset += 30 + entry.name.length + entry.data.length;
  }

  const centralStart = offset;
  for (let i = 0; i < encoded.length; i += 1) {
    const entry = encoded[i];
    u32(view, offset, 0x02014b50);
    u16(view, offset + 4, 20);
    u16(view, offset + 6, 20);
    u16(view, offset + 8, 0x0800);
    u16(view, offset + 10, 0);
    u16(view, offset + 12, now.time);
    u16(view, offset + 14, now.date);
    u32(view, offset + 16, entry.crc);
    u32(view, offset + 20, entry.data.length);
    u32(view, offset + 24, entry.data.length);
    u16(view, offset + 28, entry.name.length);
    u16(view, offset + 30, 0);
    u16(view, offset + 32, 0);
    u16(view, offset + 34, 0);
    u16(view, offset + 36, 0);
    u32(view, offset + 38, 0);
    u32(view, offset + 42, centrals[i]);
    out.set(entry.name, offset + 46);
    offset += 46 + entry.name.length;
  }

  const centralSize = offset - centralStart;
  u32(view, offset, 0x06054b50);
  u16(view, offset + 4, 0);
  u16(view, offset + 6, 0);
  u16(view, offset + 8, encoded.length);
  u16(view, offset + 10, encoded.length);
  u32(view, offset + 12, centralSize);
  u32(view, offset + 16, centralStart);
  u16(view, offset + 20, 0);

  return new Blob([out], { type: "application/zip" });
}
