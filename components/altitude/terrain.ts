export function chapterAt(y: number, stops: number[], height: number) {
  const next = stops.findIndex(stop => stop > y);
  if (next < 0) return stops.length - 1;
  if (!next) return 0;
  const span = Math.min(height, stops[next] - stops[next - 1]);
  const t = Math.max(0, 1 - (stops[next] - y) / span);
  return next - 1 + t * t * (3 - 2 * t);
}

function hash(x: number, z: number) {
  const v = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

function noise(x: number, z: number) {
  const i = Math.floor(x), j = Math.floor(z);
  const u = x - i, v = z - j;
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v)
    + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}

// Coordinates are relative to ridge distance so distant ranges keep fine detail.
export function elevation(x: number, z: number, ridge: number) {
  let n = 0;
  for (let f = 1; f <= 64; f *= 2) {
    n += (noise(x * 4 * f + ridge * 17, z * 7 * f + ridge * 3) - .5) / Math.pow(f, .83);
  }
  const peak = .15 * Math.max(0, 1 - Math.abs(x - .25 + .19 * Math.sin(ridge * 4)) * 4);
  return .08 - ridge * .069 + n * .146 + peak - Math.abs(z) * 1.32;
}
