import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const output = resolve("public/models/narayana-dental-anatomy.glb");
const binaryParts = [];
const bufferViews = [];
const accessors = [];
const meshes = [];
const nodes = [];
let byteLength = 0;

const materials = [
  { name: "Polished enamel", baseColorFactor: [0.91, 0.86, 0.75, 1], metallicFactor: 0, roughnessFactor: 0.28 },
  { name: "Natural dentin", baseColorFactor: [0.79, 0.59, 0.39, 1], metallicFactor: 0, roughnessFactor: 0.42 },
  { name: "Root cementum", baseColorFactor: [0.86, 0.77, 0.62, 1], metallicFactor: 0, roughnessFactor: 0.46 },
  { name: "Pulp tissue", baseColorFactor: [0.72, 0.2, 0.19, 1], metallicFactor: 0, roughnessFactor: 0.5 },
  { name: "Gingiva", baseColorFactor: [0.68, 0.27, 0.34, 1], metallicFactor: 0, roughnessFactor: 0.52 },
  { name: "Mandible model", baseColorFactor: [0.78, 0.69, 0.54, 1], metallicFactor: 0, roughnessFactor: 0.56 },
  { name: "Titanium implant", baseColorFactor: [0.42, 0.57, 0.67, 1], metallicFactor: 0.78, roughnessFactor: 0.24 },
  { name: "Orthodontic brackets", baseColorFactor: [0.69, 0.78, 0.83, 1], metallicFactor: 0.72, roughnessFactor: 0.23 },
  { name: "Orthodontic wire", baseColorFactor: [0.76, 0.85, 0.89, 1], metallicFactor: 0.82, roughnessFactor: 0.18 }
].map(material => ({ pbrMetallicRoughness: material, doubleSided: true }));

function align4() {
  const padding = (4 - (byteLength % 4)) % 4;
  if (padding) {
    binaryParts.push(Buffer.alloc(padding));
    byteLength += padding;
  }
}

function addAccessor(data, componentType, type, count, target, min, max) {
  align4();
  const bytes = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  const view = bufferViews.length;
  bufferViews.push({ buffer: 0, byteOffset: byteLength, byteLength: bytes.byteLength, target });
  binaryParts.push(bytes);
  byteLength += bytes.byteLength;
  const accessor = { bufferView: view, componentType, count, type };
  if (min) accessor.min = min;
  if (max) accessor.max = max;
  accessors.push(accessor);
  return accessors.length - 1;
}

function calculateNormals(positions, indices) {
  const normals = new Float32Array(positions.length);
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 3, b = indices[i + 1] * 3, c = indices[i + 2] * 3;
    const abx = positions[b] - positions[a], aby = positions[b + 1] - positions[a + 1], abz = positions[b + 2] - positions[a + 2];
    const acx = positions[c] - positions[a], acy = positions[c + 1] - positions[a + 1], acz = positions[c + 2] - positions[a + 2];
    const nx = aby * acz - abz * acy, ny = abz * acx - abx * acz, nz = abx * acy - aby * acx;
    for (const index of [a, b, c]) {
      normals[index] += nx; normals[index + 1] += ny; normals[index + 2] += nz;
    }
  }
  for (let i = 0; i < normals.length; i += 3) {
    const length = Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1;
    normals[i] /= length; normals[i + 1] /= length; normals[i + 2] /= length;
  }
  return normals;
}

function addMesh(name, material, positions, indices) {
  const points = new Float32Array(positions);
  const faces = points.length / 3 <= 65535 ? new Uint16Array(indices) : new Uint32Array(indices);
  const normals = calculateNormals(points, faces);
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < points.length; i += 3) {
    for (let axis = 0; axis < 3; axis++) {
      min[axis] = Math.min(min[axis], points[i + axis]);
      max[axis] = Math.max(max[axis], points[i + axis]);
    }
  }
  const positionAccessor = addAccessor(points, 5126, "VEC3", points.length / 3, 34962, min, max);
  const normalAccessor = addAccessor(normals, 5126, "VEC3", normals.length / 3, 34962);
  const indexComponentType = faces instanceof Uint16Array ? 5123 : 5125;
  const indexAccessor = addAccessor(faces, indexComponentType, "SCALAR", faces.length, 34963);
  meshes.push({
    name,
    primitives: [{ attributes: { POSITION: positionAccessor, NORMAL: normalAccessor }, indices: indexAccessor, material, mode: 4 }]
  });
  nodes.push({ name, mesh: meshes.length - 1 });
  return meshes.length - 1;
}

function addInstance(name, mesh, translation, scale, rotation = [0, 0, 0, 1]) {
  nodes.push({ name, mesh, translation, scale, rotation });
}

function connectRings(indices, ringCount, segments, offset = 0) {
  for (let row = 0; row < ringCount - 1; row++) {
    for (let col = 0; col < segments; col++) {
      const a = offset + row * segments + col;
      const b = offset + row * segments + (col + 1) % segments;
      const c = offset + (row + 1) * segments + col;
      const d = offset + (row + 1) * segments + (col + 1) % segments;
      indices.push(a, c, b, b, c, d);
    }
  }
}

function crownProfile(t) {
  const stops = [[0, 0.38], [0.12, 0.49], [0.3, 0.59], [0.52, 0.63], [0.72, 0.6], [0.88, 0.49], [1, 0.45]];
  const slopeAt = index => {
    const before = stops[Math.max(0, index - 1)];
    const after = stops[Math.min(stops.length - 1, index + 1)];
    return (after[1] - before[1]) / (after[0] - before[0]);
  };
  for (let i = 0; i < stops.length - 1; i++) {
    const [ta, ra] = stops[i], [tb, rb] = stops[i + 1];
    if (t <= tb) {
      const span = tb - ta, f = (t - ta) / span;
      const f2 = f * f, f3 = f2 * f;
      return (2 * f3 - 3 * f2 + 1) * ra
        + (f3 - 2 * f2 + f) * span * slopeAt(i)
        + (-2 * f3 + 3 * f2) * rb
        + (f3 - f2) * span * slopeAt(i + 1);
    }
  }
  return 0.45;
}

function cuspHeight(x, z) {
  const centers = [
    [-0.23, -0.21, 0.175],
    [0.23, -0.19, 0.16],
    [-0.24, 0.19, 0.155],
    [0.2, 0.22, 0.145],
    [-0.02, 0.35, 0.075]
  ];
  let height = 0;
  for (const [cx, cz, peak] of centers) {
    const d2 = (x - cx) ** 2 + (z - cz) ** 2;
    height += peak * Math.exp(-d2 / 0.012);
  }
  const distanceToSegment = (ax, az, bx, bz) => {
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    return Math.hypot(x - ax - t * dx, z - az - t * dz);
  };
  const fissures = [
    [-0.35, 0, 0.35, 0],
    [0, -0.34, 0, 0.34],
    [-0.24, -0.24, 0, 0],
    [0, 0, 0.25, 0.25],
    [-0.25, 0.22, 0, 0],
    [0, 0, 0.2, -0.25]
  ];
  const fissureDepth = fissures.reduce((depth, [ax, az, bx, bz]) => {
    const distance = distanceToSegment(ax, az, bx, bz);
    return depth + 0.04 * Math.exp(-(distance * distance) / 0.0022);
  }, 0);
  const centralFossa = 0.06 * Math.exp(-(x * x + z * z) / 0.012);
  return 0.79 + height - fissureDepth - centralFossa;
}

function addCrownSide(name, material, scale, thetaStart, thetaEnd) {
  const rows = 72, segments = 96;
  const positions = [], indices = [];
  for (let row = 0; row < rows; row++) {
    const t = row / (rows - 1);
    for (let col = 0; col < segments; col++) {
      const theta = thetaStart + (thetaEnd - thetaStart) * col / (segments - 1);
      const lobes = 1 + 0.043 * Math.cos(theta * 4) + 0.014 * Math.cos(theta * 8) + 0.004 * Math.sin(theta * 3 + t * 5);
      const radius = crownProfile(t) * lobes * scale;
      const x = radius * Math.cos(theta), z = radius * Math.sin(theta);
      const topY = cuspHeight(x, z);
      const y = t < 0.82 ? t * 0.92 : 0.7544 + (topY - 0.7544) * ((t - 0.82) / 0.18);
      positions.push(x, y * (scale < 0.95 ? 0.98 : 1), z);
    }
  }
  for (let row = 0; row < rows - 1; row++) {
    for (let col = 0; col < segments - 1; col++) {
      const a = row * segments + col, b = a + 1, c = a + segments, d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  return addMesh(name, material, positions, indices);
}

function addOcclusal(name, material, scale) {
  const rings = 24, segments = 96, positions = [0, cuspHeight(0, 0), 0], indices = [];
  for (let ring = 1; ring <= rings; ring++) {
    const radius = 0.45 * scale * ring / rings;
    for (let col = 0; col < segments; col++) {
      const theta = 2 * Math.PI * col / segments;
      const lobes = 1 + 0.043 * Math.cos(theta * 4) + 0.014 * Math.cos(theta * 8) + 0.004 * Math.sin(theta * 3);
      const x = radius * lobes * Math.cos(theta), z = radius * lobes * Math.sin(theta);
      positions.push(x, cuspHeight(x, z) * (scale < 0.95 ? 0.98 : 1), z);
    }
  }
  for (let col = 0; col < segments; col++) {
    const next = (col + 1) % segments;
    indices.push(0, 1 + next, 1 + col);
  }
  connectRings(indices, rings, segments, 1);
  return addMesh(name, material, positions, indices);
}

function addTube(name, material, path, radiusAt, rings = 40, segments = 24) {
  const positions = [], indices = [];
  for (let row = 0; row < rings; row++) {
    const t = row / (rings - 1), point = path(t);
    const before = path(Math.max(0, t - 0.002)), after = path(Math.min(1, t + 0.002));
    let tx = after[0] - before[0], ty = after[1] - before[1], tz = after[2] - before[2];
    const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
    let ux = ty, uy = -tx, uz = 0;
    const ul = Math.hypot(ux, uy, uz) || 1; ux /= ul; uy /= ul;
    let vx = ty * uz - tz * uy, vy = tz * ux - tx * uz, vz = tx * uy - ty * ux;
    const vl = Math.hypot(vx, vy, vz) || 1; vx /= vl; vy /= vl; vz /= vl;
    for (let col = 0; col < segments; col++) {
      const angle = 2 * Math.PI * col / segments;
      const radius = radiusAt(t, angle);
      const cs = Math.cos(angle) * radius, sn = Math.sin(angle) * radius;
      positions.push(point[0] + ux * cs + vx * sn, point[1] + uy * cs + vy * sn, point[2] + uz * cs + vz * sn);
    }
  }
  connectRings(indices, rings, segments);
  return addMesh(name, material, positions, indices);
}

function addBox(name, material, center, size) {
  const [x, y, z] = center, [sx, sy, sz] = size;
  const positions = [
    x-sx/2,y-sy/2,z-sz/2, x+sx/2,y-sy/2,z-sz/2, x+sx/2,y+sy/2,z-sz/2, x-sx/2,y+sy/2,z-sz/2,
    x-sx/2,y-sy/2,z+sz/2, x+sx/2,y-sy/2,z+sz/2, x+sx/2,y+sy/2,z+sz/2, x-sx/2,y+sy/2,z+sz/2
  ];
  const faces = [0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];
  return addMesh(name, material, positions, faces);
}

const enamelFront = addCrownSide("EnamelFront", 0, 1, 0, Math.PI);
const enamelBack = addCrownSide("EnamelBack", 0, 1, Math.PI, 2 * Math.PI);
const enamelTop = addOcclusal("EnamelOcclusal", 0, 1);
const dentinFront = addCrownSide("DentinFront", 1, 0.84, 0, Math.PI);
const dentinBack = addCrownSide("DentinBack", 1, 0.84, Math.PI, 2 * Math.PI);
const rootRadius = maximum => (t, angle) => {
  const taper = Math.pow(1 - t, 0.78);
  const fluting = 1 + 0.035 * Math.cos(3 * angle + t * 1.4) + 0.014 * Math.cos(7 * angle - t * 3);
  return maximum * taper * fluting + 0.003;
};
addTube("Root 1", 2, t => [-0.18 - 0.23 * t, -0.03 - 1.25 * t, 0.12 + 0.1 * t], rootRadius(0.19), 56, 24);
addTube("Root 2", 2, t => [0.18 + 0.23 * t, -0.03 - 1.18 * t, 0.12 + 0.1 * t], rootRadius(0.18), 56, 24);
addTube("Root 3", 2, t => [0.02 + 0.04 * t, -0.03 - 1.35 * t, -0.23 - 0.1 * t], rootRadius(0.17), 56, 24);
addTube("DentinRoot 1", 1, t => [-0.17 - 0.2 * t, -0.04 - 1.16 * t, 0.12 + 0.1 * t], rootRadius(0.12), 56, 24);
addTube("DentinRoot 2", 1, t => [0.17 + 0.2 * t, -0.04 - 1.09 * t, 0.12 + 0.1 * t], rootRadius(0.11), 56, 24);
addTube("DentinRoot 3", 1, t => [0.02 + 0.03 * t, -0.04 - 1.24 * t, -0.23 - 0.1 * t], rootRadius(0.1), 56, 24);
const pulpChamber = makeEllipsoid([0, 0.38, 0], [0.22, 0.28, 0.2], 28, 20);
addMesh("PulpChamber", 3, pulpChamber.positions, pulpChamber.indices);
for (const [i, x, z] of [[1,-0.16,0.12],[2,0.16,0.12],[3,0,-0.2]]) {
  addTube(`PulpCanal ${i}`, 3, t => [x * (1 + t * 0.65), 0.18 - 0.82 * t, z * (1 + t * 0.3)], t => 0.045 * (1 - t) + 0.012, 24, 12);
}

function makeEllipsoid(center, radii, longitude, latitude) {
  const positions = [], indices = [];
  for (let y = 0; y <= latitude; y++) {
    const phi = Math.PI * y / latitude;
    for (let x = 0; x <= longitude; x++) {
      const theta = 2 * Math.PI * x / longitude;
      positions.push(
        center[0] + radii[0] * Math.sin(phi) * Math.cos(theta),
        center[1] + radii[1] * Math.cos(phi),
        center[2] + radii[2] * Math.sin(phi) * Math.sin(theta)
      );
    }
  }
  for (let y = 0; y < latitude; y++) {
    for (let x = 0; x < longitude; x++) {
      const a = y * (longitude + 1) + x, b = a + longitude + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return { positions, indices };
}

const gingiva = addTube("JawGingiva", 4, t => [0.76 * Math.sin(Math.PI * (t - 0.5)), -0.2, 0.44 * Math.cos(Math.PI * (t - 0.5)) - 0.08], () => 0.115, 64, 16);
const jaw = addTube("Mandible", 5, t => [0.79 * Math.sin(Math.PI * (t - 0.5)), -0.34, 0.48 * Math.cos(Math.PI * (t - 0.5)) - 0.08], () => 0.19, 64, 20);
for (let i = 0; i < 12; i++) {
  const t = (i / 11 - 0.5) * 0.86;
  const x = 0.67 * Math.sin(Math.PI * t);
  const z = 0.42 * Math.cos(Math.PI * t) - 0.03;
  const scale = i > 3 && i < 8 ? 0.28 : 0.24;
  const rotation = [0, Math.sin(Math.PI * t) * 0.28, 0, 1];
  addInstance(`ArchTooth ${i + 1} front`, enamelFront, [x, -0.12, z], [scale, scale, scale], rotation);
  addInstance(`ArchTooth ${i + 1} back`, enamelBack, [x, -0.12, z], [scale, scale, scale], rotation);
  addInstance(`ArchTooth ${i + 1} cusp`, enamelTop, [x, -0.12, z], [scale, scale, scale], rotation);
}

addTube("ImplantFixture", 6, t => [0.05, -0.78 + 0.82 * t, 0.05], t => {
  const thread = 0.018 * (0.5 + 0.5 * Math.cos(t * 2 * Math.PI * 12));
  return 0.095 + thread - t * 0.02;
}, 96, 24);
addTube("ImplantAbutment", 6, t => [0.05, 0.02 + 0.2 * t, 0.05], () => 0.075, 24, 20);
addTube("ImplantCrown", 0, t => [0.05, 0.2 + 0.55 * t, 0.05], t => 0.15 + 0.09 * Math.sin(Math.PI * t), 28, 32);
for (const [label, x] of [["Left", -0.37], ["Center", 0], ["Right", 0.37]]) {
  const y = label === "Center" ? 0.16 : 0.08;
  addInstance(`BridgeUnit${label}Front`, enamelFront, [x, y, 0.05], [0.48, 0.48, 0.48]);
  addInstance(`BridgeUnit${label}Back`, enamelBack, [x, y, 0.05], [0.48, 0.48, 0.48]);
  addInstance(`BridgeUnit${label}Cusp`, enamelTop, [x, y, 0.05], [0.48, 0.48, 0.48]);
}
addTube("BridgeConnector", 6, t => [-0.39 + 0.78 * t, 0.52, 0.04], () => 0.035, 28, 12);

for (let i = 0; i < 7; i++) {
  const x = -0.39 + i * 0.13;
  const y = 0.35 + 0.1 * Math.cos((x / 0.43) * Math.PI / 2);
  addBox(`BraceBracket ${i + 1}`, 7, [x, y, 0.56 - 0.08 * Math.abs(x)], [0.085, 0.09, 0.045]);
}
addTube("BraceWire", 8, t => {
  const x = -0.43 + 0.86 * t;
  return [x, 0.45 + 0.1 * Math.cos((x / 0.43) * Math.PI / 2), 0.54 - 0.08 * Math.abs(x)];
}, () => 0.014, 60, 10);

const json = {
  asset: { version: "2.0", generator: "Narayana Dental College — custom procedural anatomy model" },
  scene: 0,
  scenes: [{ nodes: nodes.map((_, index) => index) }],
  nodes,
  meshes,
  materials,
  accessors,
  bufferViews,
  buffers: [{ byteLength }]
};
const jsonChunk = Buffer.from(JSON.stringify(json));
const jsonPadding = (4 - (jsonChunk.length % 4)) % 4;
const paddedJson = Buffer.concat([jsonChunk, Buffer.alloc(jsonPadding, 0x20)]);
const binChunk = Buffer.concat(binaryParts);
const binPadding = (4 - (binChunk.length % 4)) % 4;
const paddedBin = Buffer.concat([binChunk, Buffer.alloc(binPadding)]);
const totalLength = 12 + 8 + paddedJson.length + 8 + paddedBin.length;
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(totalLength, 8);
const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(paddedJson.length, 0);
jsonHeader.writeUInt32LE(0x4e4f534a, 4);
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(paddedBin.length, 0);
binHeader.writeUInt32LE(0x004e4942, 4);
await mkdir(dirname(output), { recursive: true });
await writeFile(output, Buffer.concat([header, jsonHeader, paddedJson, binHeader, paddedBin]));
console.log(`Wrote ${output} (${Math.round(totalLength / 1024)} KiB, ${meshes.length} meshes, ${nodes.length} nodes)`);
