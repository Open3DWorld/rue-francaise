// Exporte les objets de rue dessinés par code en GLB (mètres, pied en y = 0, face avant vers +z).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { writeFileSync } from 'node:fs';
import { FORMES } from './source/mobilier116.js';

globalThis.FileReader = class {   // GLTFExporter attend l'API du navigateur
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = 'data:' + b.type + ';base64,' + Buffer.from(r).toString('base64'); this.onloadend?.(); }); }
};
const save = async (name, obj) => writeFileSync('glb/' + name + '.glb', Buffer.from(await new GLTFExporter().parseAsync(obj, { binary: true })));
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .8, metalness: 0, ...o });
const colored = mat('#ffffff', { vertexColors: true, side: THREE.DoubleSide, name: 'peinture' });

// [index dans FORMES, nom, longueur, largeur]
const LIST = [[0, 'banc', 1.8], [1, 'chaise-banc', .6], [2, 'corbeille'], [3, 'potelet'], [4, 'barriere-croix-saint-andre', 1.5], [5, 'arceau-velo', .75], [6, 'horodateur'], [7, 'borne-incendie'], [8, 'jardiniere', 1.2, .5], [9, 'armoire-technique-etroite', .5, .3], [10, 'armoire-technique-moyenne', .8, .35], [11, 'armoire-technique-large', 1.4, .4], [13, 'fontaine'], [14, 'pot-terre-cuite', .6], [15, 'fosse-arbre', 1.4, 1.4], [16, 'sanisette']];
for (const [i, name, L = 1, l = .5] of LIST) {
  const F = FORMES[i]; if (!F) { console.log('absent', i, name); continue; }
  for (const [v, suffix] of [[0, ''], [1, '-leger']]) {
    if (v && name === 'sanisette') continue;
    const m = new THREE.Mesh(F[v](), colored); m.name = name; m.scale.set(...F[2](L, l)); m.geometry.applyMatrix4(new THREE.Matrix4().makeScale(m.scale.x, m.scale.y, m.scale.z)); m.scale.set(1, 1, 1); m.geometry.computeVertexNormals();
    await save(name + suffix, m);
  }
}

// lampadaires (mêmes volumes que la carte)
const metal = mat('#3d4442', { name: 'fonte' }), glass = mat('#f2efe4', { emissive: '#4a4434', name: 'verre' });
const part = (g, m, x = 0, y = 0, z = 0, sx = 1, sy = 1) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, 1); return o; };
const group = (name, ...c) => { const g = new THREE.Group(); g.name = name; g.add(...c); return g; };
const pole = new THREE.CylinderGeometry(.06, .1, 1, 8).translate(0, .5, 0), arm = new THREE.CylinderGeometry(.04, .04, 1, 6).rotateZ(Math.PI / 2).translate(.5, 0, 0);
const lantern = new THREE.CylinderGeometry(.14, .2, .42, 6), head = new THREE.BoxGeometry(.55, .14, .26);
const mastPole = new THREE.CylinderGeometry(.05, .12, 1, 8).translate(0, .5, 0);
const crosse = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, -.35, 0), new THREE.Vector3(0, .12, 0), new THREE.Vector3(1, .14, 0)), 10, .035, 6);
const ledTop = new THREE.CapsuleGeometry(.11, .5, 3, 8).rotateZ(Math.PI / 2).scale(1, .5, 1.25).rotateZ(-.08), ledGlass = new THREE.BoxGeometry(.5, .02, .2).rotateZ(-.08).translate(0, -.05, 0);
await save('lampadaire-console-murale', group('console', part(arm, metal, 0, 4.6, 0, .75), part(lantern, glass, .75, 4.3)));
await save('lampadaire-mat-lanterne-4m', group('mat', part(pole, metal, 0, 0, 0, 1, 3.7), part(lantern, glass, 0, 3.9)));
await save('lampadaire-mat-bras-4m', group('mat', part(pole, metal, 0, 0, 0, 1, 4), part(arm, metal, 0, 4, 0, .35), part(head, glass, .35, 3.95, 0, .7)));
for (const [name, h, L] of [['lampadaire-crosse-8m', 8, 1.4], ['lampadaire-crosse-10m', 10, 1.9]])
  await save(name, group(name, part(mastPole, metal, 0, 0, 0, 1, h - .35), part(crosse, metal, 0, h, 0, L, L * .9), part(ledTop, metal, L, h + .1), part(ledGlass, glass, L, h + .1)));
console.log('ok');
