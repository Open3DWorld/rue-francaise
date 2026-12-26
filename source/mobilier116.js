// Mobilier relevé (v116) : PCRS vecteur de la Métropole (ODbL) → data/mobilier116.{json,bin} (gen.py), carrés de 64 m.
// Formes dessinées par code d'après Panoramax (etalab-2.0) ; une seule matière, couleurs par sommet, instances remplies à l'approche.
// Repère local : x = longueur relevée, +z = devant, pied en y = 0. Hauteurs non relevées : valeurs courantes.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const NOIR = '#25292b', GRIS = '#565c5e', BOIS = '#7a5236', BETON = '#b9b2a4', ROUGE = '#b3261e', BEIGE = '#c9c3b2', TERRE = '#4b3a2b', VERT = '#55703a';
const teinte = (g, c) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const B = (c, w, h, d, x = 0, y = 0, z = 0, rx = 0) => teinte(new THREE.BoxGeometry(w, h, d).rotateX(rx).translate(x, y, z), c);
const C = (c, r1, r0, h, x, y, z, n = 10) => teinte(new THREE.CylinderGeometry(r1, r0, h, n).translate(x, y, z), c);
const T = (c, a, b, r, n = 6) => { const u = new THREE.Vector3(...a), v = new THREE.Vector3(...b), d = v.clone().sub(u); return teinte(new THREE.CylinderGeometry(r, r, d.length(), n).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())).translate(...u.add(v).multiplyScalar(.5).toArray()), c); };
const M = (...L) => mergeGeometries(L.flat());
const S = (n, f) => Array.from({ length: n }, (_, i) => f(i));
function banc(L, loin) {
  if (loin) return M(B(BOIS, L, .05, .42, 0, .44, .03), B(BOIS, L, .34, .04, 0, .68, -.23, -.2), B(NOIR, .05, .44, .4, -L * .4, .22, 0), B(NOIR, .05, .44, .4, L * .4, .22, 0));
  const P = [-1, 1].flatMap((s) => { const x = s * L * .42; return [T(NOIR, [x, 0, .22], [x, .43, .17], .02), T(NOIR, [x, 0, -.24], [x, .43, -.15], .02), T(NOIR, [x, .42, .23], [x, .42, -.18], .02), T(NOIR, [x, .42, -.17], [x, .88, -.29], .02), T(NOIR, [x, .64, -.2], [x, .64, .18], .017), T(NOIR, [x, .64, .18], [x, .42, .2], .017)]; });
  return M(P, S(5, (i) => B(BOIS, L, .032, .075, 0, .455, .2 - i * .088)), S(4, (i) => B(BOIS, L, .075, .028, 0, .54 + i * .095, -.185 - i * .025, -.24)));
}
function corbeille(loin) {   // corbeille évasée à lames
  if (loin) return M(C(NOIR, .24, .16, .85, 0, .43, 0, 8));
  const l = S(20, (i) => { const a = i / 20 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return [T(NOIR, [c * .17, .04, s * .17], [c * .19, .62, s * .19], .013, 4), T(NOIR, [c * .19, .62, s * .19], [c * .27, .88, s * .27], .013, 4)]; }).flat();
  return M(l, C(NOIR, .18, .18, .05, 0, .04, 0, 16), C('#15181a', .165, .15, .7, 0, .4, 0, 14), teinte(new THREE.TorusGeometry(.27, .014, 5, 20).rotateX(Math.PI / 2).translate(0, .88, 0), NOIR));
}
const potelet = (loin) => loin ? M(C(NOIR, .04, .045, 1, 0, .5, 0, 5)) : M(C(NOIR, .038, .042, .94, 0, .47, 0, 10), C(NOIR, .05, .05, .03, 0, .9, 0, 10), teinte(new THREE.SphereGeometry(.052, 10, 7).translate(0, .985, 0), NOIR), C(NOIR, .055, .06, .05, 0, .025, 0, 10));
function barriere(loin) {   // croix de Saint-André, longueur 1 (mise à l'échelle)
  const r = .018, n = loin ? 3 : 6, L = [T(NOIR, [-.48, 0, 0], [-.48, 1, 0], .024, n), T(NOIR, [.48, 0, 0], [.48, 1, 0], .024, n), T(NOIR, [-.48, .9, 0], [.48, .9, 0], r, n), T(NOIR, [-.48, .22, 0], [.48, .22, 0], r, n), T(NOIR, [-.48, .22, 0], [.48, .9, 0], .012, n), T(NOIR, [-.48, .9, 0], [.48, .22, 0], .012, n)];
  if (!loin) L.push(teinte(new THREE.SphereGeometry(.032, 8, 6).translate(-.48, 1.02, 0), NOIR), teinte(new THREE.SphereGeometry(.032, 8, 6).translate(.48, 1.02, 0), NOIR), teinte(new THREE.TorusGeometry(.07, .01, 4, 14).translate(0, .56, 0), NOIR));
  return M(L);
}
function arceau(loin) { const n = loin ? 3 : 7, r = .024; if (loin) return M(T(GRIS, [-.48, 0, 0], [-.48, .8, 0], r, n), T(GRIS, [.48, 0, 0], [.48, .8, 0], r, n), T(GRIS, [-.48, .8, 0], [.48, .8, 0], r, n));
  const k = new THREE.CurvePath(), v = (x, y) => new THREE.Vector3(x, y, 0); k.add(new THREE.LineCurve3(v(-.48, 0), v(-.48, .64))); k.add(new THREE.QuadraticBezierCurve3(v(-.48, .64), v(-.48, .82), v(-.3, .82))); k.add(new THREE.LineCurve3(v(-.3, .82), v(.3, .82))); k.add(new THREE.QuadraticBezierCurve3(v(.3, .82), v(.48, .82), v(.48, .64))); k.add(new THREE.LineCurve3(v(.48, .64), v(.48, 0)));
  return M(teinte(new THREE.TubeGeometry(k, 30, r, 7), GRIS)); }
const horodateur = (loin) => M(B(NOIR, .24, 1.45, .2, 0, .725, 0), B('#d9a514', .3, .07, .26, 0, 1.47, 0), B(NOIR, .36, .16, .32, 0, 1.58, 0), ...(loin ? [] : [B(NOIR, .32, .06, .28, 0, .03, 0), B('#2b5ea8', .13, .13, .012, 0, 1.3, .104), B('#93a39a', .13, .08, .012, 0, 1.14, .104), B('#6d7375', .15, .16, .012, 0, .94, .104), B('#0e1011', .09, .06, .014, 0, .72, .104)]));
const incendie = (loin) => loin ? M(C(ROUGE, .1, .1, .85, 0, .42, 0, 6)) : M(C(ROUGE, .15, .16, .06, 0, .03, 0, 14), C(ROUGE, .085, .095, .56, 0, .33, 0, 14), C(ROUGE, .125, .1, .2, 0, .7, 0, 14), teinte(new THREE.SphereGeometry(.125, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, .8, 0), ROUGE), C(ROUGE, .035, .035, .06, 0, .94, 0, 6), T('#c9ccca', [0, .62, .08], [0, .62, .2], .055, 12), T('#c9ccca', [-.2, .66, 0], [.2, .66, 0], .038, 12));
function bac(loin) {   // coque unité (1 × 1 au sol, 1 = hauteur) : paroi, terre, touffes
  const p = [B(BETON, 1, 1, .08, 0, .5, .46), B(BETON, 1, 1, .08, 0, .5, -.46), B(BETON, .08, 1, .84, .46, .5, 0), B(BETON, .08, 1, .84, -.46, .5, 0), B(TERRE, .84, .02, .84, 0, .9, 0)];
  let g = 7; const h = () => (g = (g * 16807) % 2147483647) / 2147483647;
  if (loin) p.push(teinte(new THREE.IcosahedronGeometry(.4, 0).scale(1, .8, 1).translate(0, 1.15, 0), VERT));
  else for (let i = 0; i < 70; i++) { const x = (h() - .5) * .76, z = (h() - .5) * .76, H = .3 + h() * .45, a = h() * 6.28, w = .035 + h() * .03, dx = Math.cos(a) * .2, dz = Math.sin(a) * .2; const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([x - w * Math.sin(a), .9, z + w * Math.cos(a), x + w * Math.sin(a), .9, z - w * Math.cos(a), x + dx, .9 + H, z + dz], 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); p.push(teinte(q, ['#55703a', '#6b8446', '#465f35'][i % 3])); }
  return M(p.map((q) => { q.deleteAttribute('uv'); return q; }));
}
function coffret(c, loin, bandes) { const L = [B(c, 1, .97, 1, 0, .485, 0), B(c, 1.05, .04, 1.08, 0, .98, 0)];
  if (!loin) { L.push(B('#6f716c', 1.01, .06, 1.01, 0, .03, 0)); for (const s of [-1, 1]) { L.push(B('#8d8b80', .012, .84, .012, 0, .5, s * .502), B('#4b4d4a', .03, .06, .03, .07, .52, s * .51)); if (bandes) for (let i = 0; i < 4; i++) L.push(B('#8d8b80', .3, .012, .012, -.25, .8 + i * .03, s * .502)); } }
  return M(L); }
function boule(n, y0, r, h) {   // feuillage de pot : feuilles fines dirigées vers l'extérieur
  const L = []; for (let i = 0; i < n; i++) { const y = 1 - (i + .5) / n * 1.55, q = Math.sqrt(1 - y * y), a = i * 2.39996, c = Math.cos(a) * q, s = Math.sin(a) * q, l = Math.hypot(c, s) || 1, w = .035 + .02 * ((i * 7) % 5) / 5, t = r * (.92 + .20 * ((i * 3) % 7) / 7), k = r * .34, g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([c * k - s / l * w, y0 + h * (.42 + y * .2), s * k + c / l * w, c * k + s / l * w, y0 + h * (.42 + y * .2), s * k - c / l * w, c * t, y0 + h * (.46 + y * .5), s * t], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([c * .6, .8, s * .6, c * .6, .8, s * .6, c * .6, .8, s * .6], 3)); L.push(teinte(g, ['#4d6a35', '#6b8a48', '#5b7a3e', '#7d9a56'][i % 4])); }
  return L; }
const pot = (loin) => M(C('#a65f3f', .5, .36, 1, 0, .5, 0, loin ? 8 : 18), ...(loin ? [] : [C('#a65f3f', .54, .54, .12, 0, .95, 0, 18)]), C(TERRE, .45, .45, .02, 0, 1.005, 0, 12), loin ? teinte(new THREE.IcosahedronGeometry(.55, 0).scale(1, .85, 1).translate(0, 1.4, 0), VERT) : boule(150, .98, .64, 1.05));
function sanisette() {   // corps brun sombre cannelé, bout clair arrondi, toit clair débordant (Panoramax 2022)
  const e = (c, w, d, H, y) => teinte(new THREE.CylinderGeometry(.5, .5, H, 28).scale(w, 1, d).translate(0, y, 0), c), N = '#4a443e', R = [];
  for (let i = 0; i < 17; i++) for (const z of [-.905, .905]) if (z < 0 || i < 4 || i > 10) R.push(B('#3b3631', .035, 2.2, .03, -.62 + i * .135, 1.15, z));
  return M(C('#cfcabd', .9, .9, 2.3, -.65, 1.15, 0, 24), B(N, 2.3, 2.3, 1.8, .4, 1.15, 0), R, e('#d8d5cb', 3.75, 2.35, .12, 2.42), e('#c4c0b4', 3.3, 2, .12, 2.31), B('#b9c6c8', .7, .85, .03, .28, 1.3, .915), B('#d9dcd8', .75, .13, .03, .28, 2.02, .915));
}
const fontaine = (loin) => M(C('#2f5a44', .13, .16, .95, 0, .475, 0, loin ? 6 : 14), C('#2f5a44', .17, .15, .1, 0, .98, 0, loin ? 6 : 14), T('#8a8f8c', [0, .72, .1], [0, .7, .24], .02, 6), B('#6c716e', .3, .03, .28, 0, .02, .25));
const cadre = (loin) => {   // fosse d'arbre : bordure, terre bombée, quelques herbes au pied
  const L = [B('#8b8579', 1, .05, .06, 0, 0, .47), B('#8b8579', 1, .05, .06, 0, 0, -.47), B('#8b8579', .06, .05, .88, .47, 0, 0), B('#8b8579', .06, .05, .88, -.47, 0, 0)], e = .45, Q = [[-e, -e], [e, -e], [e, e], [-e, e]];
  Q.forEach(([a, b], k) => { const [c, d] = Q[(k + 1) % 4], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([a, .012, b, 0, .055, 0, c, .012, d], 3)); g.computeVertexNormals(); L.push(teinte(g, ['#5a4936', '#54442f', '#5f4e3a', '#4f402e'][k])); });
  if (!loin) for (let k = 0; k < 18; k++) { const a = k * 2.39996, r = .16 + .27 * ((k * 7) % 9) / 9, x = Math.cos(a) * r, z = Math.sin(a) * r, h = .05 + .09 * ((k * 5) % 7) / 7, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([x - .012 * Math.sin(a), .02, z + .012 * Math.cos(a), x + .012 * Math.sin(a), .02, z - .012 * Math.cos(a), x * 1.12, .02 + h, z * 1.12], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); L.push(teinte(g, k % 3 ? '#7f8a55' : '#a0935f')); }
  return M(L); };
// type : [près, loin, échelle(L, l), rayon près, rayon loin, ombre]
const un = () => [1, 1, 1], armoire = (L, l) => [L, L > 1 ? 1.35 : L > .65 ? 1.2 : L > .42 ? .95 : .6, l];
const FORMES = [
  [() => banc(1.8, 0), () => banc(1.8, 1), (L) => [L / 1.8, 1, 1], 45, 130, 1], [() => banc(.6, 0), () => banc(.6, 1), (L) => [L / .6, 1, 1], 40, 100, 1], [() => corbeille(0), () => corbeille(1), un, 35, 110, 1],
  [() => potelet(0), () => potelet(1), un, 26, 100, 0], [() => barriere(0), () => barriere(1), (L) => [L, 1, 1], 30, 110, 0], [() => arceau(0), () => arceau(1), (L) => [L, 1, 1], 30, 90, 0],
  [() => horodateur(0), () => horodateur(1), un, 40, 130, 1], [() => incendie(0), () => incendie(1), un, 35, 110, 1], [() => bac(0), () => bac(1), (L, l) => [L, Math.min(.6, Math.max(.4, l)), l], 45, 130, 1],
  [() => coffret(BEIGE, 0), () => coffret(BEIGE, 1), armoire, 35, 110, 0], [() => coffret(BEIGE, 0), () => coffret(BEIGE, 1), armoire, 35, 110, 0], [() => coffret(BEIGE, 0), () => coffret(BEIGE, 1), armoire, 35, 110, 0], [() => coffret('#a9aca4', 0, 1), () => coffret('#a9aca4', 1), armoire, 40, 130, 1],
  [() => fontaine(0), () => fontaine(1), un, 40, 100, 1], [() => pot(0), () => pot(1), (L, l) => [L, Math.min(.65, L * .8), l], 45, 130, 1], [() => cadre(0), () => cadre(1), (L, l) => [L, 1, l], 34, 120, 0], [sanisette, sanisette, un, 60, 200, 1]];
export const triangles116 = () => FORMES.map((f) => f && [f[0]().attributes.position.count / 3, f[1]().attributes.position.count / 3]);
export async function buildMobilier116(scene, heightAt, collisions = null) {
  const q0 = new URLSearchParams(location.search); if (q0.has('sansmob116')) return null;
  const [J, buf] = await Promise.all([fetch('data/mobilier116.json').then((r) => r.json()), fetch('data/mobilier116.bin').then((r) => r.arrayBuffer())]);
  const U = new Uint16Array(buf), cases = new Map(), grp = new THREE.Group(); grp.name = 'mobilier116'; grp.matrixAutoUpdate = false; scene.add(grp);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), total = new Array(17).fill(0);
  let k = 0;
  for (let i = 0; i < J.cases.length; i += 3) { const [cx, cy, n] = J.cases.slice(i, i + 3), L = [], ox = cx * 64 - 3075, oy = cy * 64 - 1425;
    for (let j = 0; j < n; j++, k += 6) { const t = U[k + 5] >> 10, l = (U[k + 5] & 1023) / 100, x = ox + U[k] / 1000, y = oy + U[k + 1] / 1000, a = U[k + 3] / 1e4, le = U[k + 4] / 100; total[t]++;
      L.push({ t, x, y, z: U[k + 2] ? (U[k + 2] - 1000) / 100 : null, a, le, l });
      if (collisions && t !== 15) { if (t === 2 || t === 3 || t === 7 || t === 13 || t === 14) collisions.cercle(x, y, t === 14 ? le / 2 : [0, 0, .22, .05, 0, 0, 0, .13, 0, 0, 0, 0, 0, .16][t]); else collisions.boite(x, y, a, { cx: 0, cz: 0, hx: le / 2, hz: Math.max(.04, l / 2) }); } }
    cases.set(cx * 1000 + cy, L); }
  const touch = matchMedia('(pointer: coarse)').matches, f = touch ? .6 : 1;
  const lots = FORMES.map((F) => F && [0, 1].map((v) => ({ g: null, F, v, im: null, cap: 0 })));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const matrice = (o) => { if (!o.m) { q.setFromAxisAngle(up, o.a); m4.compose(p.set(o.x, o.z ?? heightAt(o.x, o.y), -o.y), q, s.set(...FORMES[o.t][2](o.le, o.l))); o.m = Float32Array.from(m4.elements); } return o.m; };
  const remplir = (lot, L) => { if (!L.length) { if (lot.im) lot.im.visible = false; return; }
    if (!lot.im || lot.cap < L.length) { if (lot.im) { grp.remove(lot.im); lot.im.dispose(); } lot.g ||= lot.F[lot.v](); lot.cap = Math.ceil(L.length * 1.5 / 32) * 32;
      const im = lot.im = new THREE.InstancedMesh(lot.g, mat, lot.cap); im.frustumCulled = false; im.matrixAutoUpdate = false; im.receiveShadow = true; im.castShadow = !lot.v && !!lot.F[5]; im.userData.mobilier = true; grp.add(im); }
    const A = lot.im.instanceMatrix; L.forEach((o, i) => A.array.set(matrice(o), i * 16)); A.clearUpdateRanges(); A.addUpdateRange(0, L.length * 16); A.needsUpdate = true; lot.im.count = L.length; lot.im.visible = true; };
  let last = null, file = [];
  const tick = (x, y, zoom) => { grp.visible = zoom >= 5; if (!grp.visible) return;
    if (file.length) { for (let i = 0; i < 6 && file.length; i++) remplir(...file.shift()); return; }   // quelques lots par image
    if (last && Math.hypot(last[0] - x, last[1] - y) < 6) return; last = [x, y];
    const S2 = lots.map((l) => l && [[], []]), R = 200 * f, i0 = Math.floor((x - R + 3075) / 64), i1 = Math.floor((x + R + 3075) / 64), j0 = Math.floor((y - R + 1425) / 64), j1 = Math.floor((y + R + 1425) / 64);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (const o of cases.get(i * 1000 + j) || []) { const F = FORMES[o.t]; if (!F) continue; const d = Math.hypot(o.x - x, o.y - y); if (d < F[3] * f) S2[o.t][0].push(o); else if (d < F[4] * f) S2[o.t][1].push(o); }
    S2.forEach((b, t) => { if (b) for (const v of [0, 1]) file.push([lots[t][v], b[v]]); }); };
  console.log('mobilier116 :', JSON.stringify(total));
  return { tick, group: grp, total };
}

export { FORMES };
