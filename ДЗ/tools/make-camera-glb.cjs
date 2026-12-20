const fs = require('fs');
const path = require('path');

function hexToLinear(hex) {
    const toLinear = (c) => {
        const v = c / 255;
        return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255].map(toLinear).concat(1);
}

function box(w, h, d, cx, cy, cz) {
    const x = w / 2, y = h / 2, z = d / 2;
    const faces = [
        { n: [0, 0, 1],  v: [[-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z]] },
        { n: [0, 0, -1], v: [[x, -y, -z], [-x, -y, -z], [-x, y, -z], [x, y, -z]] },
        { n: [1, 0, 0],  v: [[x, -y, z], [x, -y, -z], [x, y, -z], [x, y, z]] },
        { n: [-1, 0, 0], v: [[-x, -y, -z], [-x, -y, z], [-x, y, z], [-x, y, -z]] },
        { n: [0, 1, 0],  v: [[-x, y, z], [x, y, z], [x, y, -z], [-x, y, -z]] },
        { n: [0, -1, 0], v: [[-x, -y, -z], [x, -y, -z], [x, -y, z], [-x, -y, z]] },
    ];
    const positions = [], normals = [], indices = [];
    faces.forEach((face, i) => {
        face.v.forEach((p) => {
            positions.push(p[0] + cx, p[1] + cy, p[2] + cz);
            normals.push(...face.n);
        });
        const o = i * 4;
        indices.push(o, o + 1, o + 2, o, o + 2, o + 3);
    });
    return { positions, normals, indices };
}

function cylinder(axis, radius, length, cx, cy, cz, segments = 32) {
    const map = {
        z: (u, v, w) => [u, v, w],
        y: (u, v, w) => [v, w, u],
        x: (u, v, w) => [w, u, v],
    }[axis];
    const positions = [], normals = [], indices = [];
    const half = length / 2;
    const add = (u, v, w, nu, nv, nw) => {
        const p = map(u, v, w), n = map(nu, nv, nw);
        positions.push(p[0] + cx, p[1] + cy, p[2] + cz);
        normals.push(...n);
        return positions.length / 3 - 1;
    };

    const side = [];
    for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        side.push([add(radius * c, radius * s, -half, c, s, 0), add(radius * c, radius * s, half, c, s, 0)]);
    }
    for (let i = 0; i < segments; i++) {
        const [a0, a1] = side[i], [b0, b1] = side[i + 1];
        indices.push(a0, b0, b1, a0, b1, a1);
    }
    [[half, 1], [-half, -1]].forEach(([w, dir]) => {
        const centerIndex = add(0, 0, w, 0, 0, dir);
        const ring = [];
        for (let i = 0; i <= segments; i++) {
            const a = (i / segments) * Math.PI * 2;
            ring.push(add(radius * Math.cos(a), radius * Math.sin(a), w, 0, 0, dir));
        }
        for (let i = 0; i < segments; i++) {
            if (dir > 0) indices.push(centerIndex, ring[i], ring[i + 1]);
            else indices.push(centerIndex, ring[i + 1], ring[i]);
        }
    });
    return { positions, normals, indices };
}

const parts = [
    { name: 'Body',        geo: box(2.0, 1.2, 0.8, 0, 0, 0),                color: 0x1b8fd2, metallic: 0.1, roughness: 0.6 },  // корпус
    { name: 'Viewfinder',  geo: box(0.7, 0.25, 0.5, -0.1, 0.72, 0.05),      color: 0x3a3a3a, metallic: 0.2, roughness: 0.5 },  // видоискатель
    { name: 'Flash',       geo: box(0.4, 0.22, 0.3, 0.7, 0.71, 0.1),        color: 0xf5ee3a, metallic: 0.0, roughness: 0.4 },  // вспышка
    { name: 'LensBarrel',  geo: cylinder('z', 0.5, 0.45, 0, -0.02, 0.62),   color: 0x222222, metallic: 0.3, roughness: 0.5 },  // корпус объектива
    { name: 'LensRing',    geo: cylinder('z', 0.36, 0.1, 0, -0.02, 0.85),   color: 0xeeeeee, metallic: 0.8, roughness: 0.3 },  // кольцо
    { name: 'LensGlass',   geo: cylinder('z', 0.28, 0.06, 0, -0.02, 0.91),  color: 0x4fc3f7, metallic: 0.9, roughness: 0.1 },  // стекло
    { name: 'Shutter',     geo: cylinder('y', 0.12, 0.1, -0.7, 0.65, 0.1),  color: 0xe53935, metallic: 0.1, roughness: 0.4 },  // кнопка спуска
];

const chunks = [];          
let byteOffset = 0;
const bufferViews = [], accessors = [], materials = [], meshes = [], nodes = [];

function pushBinary(typedArray, target) {
    const buffer = Buffer.from(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
    const padding = (4 - (buffer.length % 4)) % 4;                 
    chunks.push(buffer, Buffer.alloc(padding));
    bufferViews.push({ buffer: 0, byteOffset, byteLength: buffer.length, target });
    byteOffset += buffer.length + padding;
    return bufferViews.length - 1;
}

parts.forEach((part, index) => {
    const positions = new Float32Array(part.geo.positions);
    const normals = new Float32Array(part.geo.normals);
    const indices = new Uint16Array(part.geo.indices);

    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < positions.length; i += 3) {
        for (let k = 0; k < 3; k++) {
            min[k] = Math.min(min[k], positions[i + k]);
            max[k] = Math.max(max[k], positions[i + k]);
        }
    }

    const positionView = pushBinary(positions, 34962);   
    const normalView = pushBinary(normals, 34962);
    const indexView = pushBinary(indices, 34963);        

    accessors.push({ bufferView: positionView, componentType: 5126, count: positions.length / 3, type: 'VEC3', min, max });
    accessors.push({ bufferView: normalView, componentType: 5126, count: normals.length / 3, type: 'VEC3' });
    accessors.push({ bufferView: indexView, componentType: 5123, count: indices.length, type: 'SCALAR' });

    materials.push({
        name: part.name,
        pbrMetallicRoughness: { baseColorFactor: hexToLinear(part.color), metallicFactor: part.metallic, roughnessFactor: part.roughness },
    });
    meshes.push({
        name: part.name,
        primitives: [{ attributes: { POSITION: index * 3, NORMAL: index * 3 + 1 }, indices: index * 3 + 2, material: index }],
    });
    nodes.push({ name: part.name, mesh: index });
});

const gltf = {
    asset: { version: '2.0', generator: 'make-camera-glb.cjs' },
    scene: 0,
    scenes: [{ nodes: nodes.map((_, i) => i) }],
    nodes, meshes, materials, accessors, bufferViews,
    buffers: [{ byteLength: byteOffset }],
};

const binary = Buffer.concat(chunks);
let json = Buffer.from(JSON.stringify(gltf), 'utf8');
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);  

const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);                             
header.writeUInt32LE(2, 4);                                       
header.writeUInt32LE(12 + 8 + json.length + 8 + binary.length, 8); 

const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(json.length, 0);
jsonHeader.writeUInt32LE(0x4e4f534a, 4);                          

const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(binary.length, 0);
binHeader.writeUInt32LE(0x004e4942, 4);                          

const outputPath = path.join(__dirname, '..', 'models', 'camera.glb');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, Buffer.concat([header, jsonHeader, json, binHeader, binary]));
console.log('Готово:', outputPath, '(' + fs.statSync(outputPath).size + ' байт)');