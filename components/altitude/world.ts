import * as THREE from 'three';
import { elevation } from './terrain';

function mountain(layer: number, mobile: boolean) {
  const distance = 92 * Math.pow(.72, layer);
  const cols = mobile ? 152 : 360;
  const rows = mobile ? 12 : 28;
  const vertices = [], faces = [];
  const heights = [];
  for (let i = 0; i <= cols; i++) {
    const x = i / cols * 3.6 - 1.8;
    const crest = Math.sin(x * 15 + layer) * .026;
    heights.push(elevation(x, 0, layer));
    for (let j = 0; j <= rows; j++) {
      const z = j / rows * .46;
      const y = elevation(x, z, layer);
      vertices.push(x * distance, y * distance, (z + crest - 1) * distance);
      if (j && i) {
        const a = i * (rows + 1) + j;
        faces.push(a - rows - 2, a - 1, a, a, a - rows - 1, a - rows - 2);
      }
    }
  }
  // A single indexed mesh per ridge, including the jagged pine silhouettes.
  if (layer >= 4) {
    const trees = mobile ? 370 : 1250;
    for (let i = 0; i < trees; i++) {
      const x = i / trees * 3.6 - 1.8;
      const c = i / trees * cols, k = Math.floor(c);
      const y = heights[k] + (heights[k + 1] - heights[k]) * (c - k) - .004;
      const z = Math.sin(x * 15 + layer) * .026 - .998;
      const size = (.006 + .021 * Math.sin(i * 82) ** 4) * (layer - 3) * .6;
      const a = vertices.length / 3;
      vertices.push(x - size / 5, y, z, x, y + size, z, x + size / 5, y, z);
      faces.push(a, a + 1, a + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(faces);
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { base: { value: new THREE.Color() }, mist: { value: new THREE.Color() }, depth: { value: distance } },
    vertexShader: `varying vec3 point;
      void main(){ point = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `varying vec3 point;
      uniform vec3 base, mist;
      uniform float depth;
      void main(){
        vec3 n = normalize(cross(dFdx(point),dFdy(point)));
        float light = pow(max(0.,dot(n, normalize(vec3(.85,.44,-.28)))), 2.);
        float haze = smoothstep(.02,.29, 1. + point.z / depth);
        float grain = fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor = vec4(mix(base, mist, clamp(.44*haze + .27*light + .032*grain,0.,1.)),1.);
        #include <colorspace_fragment>
      }`,
  });
  return new THREE.Mesh(geometry, material);
}

const palettes = [
  ['#d59880','#b28279','#866f71','#52616a','#304e59','#183b46','#0c2934','#061b25'],
  ['#d3ddda','#bccfd2','#9fbcc2','#70959d','#426b77','#254b58','#15313e','#10252f'],
  ['#a8c8cc','#8db0ba','#789da9','#517887','#326677','#1d495b','#103442','#09212b'],
  ['#384163','#2a3558','#293255','#1d2948','#15233d','#101934','#091329','#050f20'],
  ['#b4766f','#855b6a','#5b4e66','#403d5b','#2d3450','#242c43','#151e34','#0f1829'],
  ['#dd8b6c','#bd7161','#885662','#584357','#3a384a','#26313d','#1a2732','#101e28'],
].map(colors => colors.map(c => new THREE.Color(c)));

export function createWorld(host: HTMLElement) {
  const mobile = innerWidth < 800;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !mobile });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(53, 1, .1, 180);
  const mountains = Array.from({length: 7}, (_, i) => mountain(i, mobile));
  scene.add(...mountains);
  host.append(renderer.domElement);
  function resize() {
    const {clientWidth: width, clientHeight: height} = host;
    camera.aspect = width / height;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.min(.5, 1.13 / camera.aspect)));
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1 : 1.5));
    renderer.setSize(width, height);
  }
  resize();
  return {
    resize,
    draw(t: number, focus: number) {
      const index = Math.min(4, Math.floor(t));
      const weight = Math.max(0, 1 - Math.abs(t - 2));
      camera.position.set(Math.sin(t * 1.6) * 3.8 + focus * weight * 2, -.65 * Math.sin(t * 1.3), -1.1 * t);
      camera.rotation.y = .07 * Math.sin(t * 2.3) - .055 * focus * weight;
      mountains.forEach(({material}, layer) => {
        const u = material.uniforms;
        u.base.value.lerpColors(palettes[index][layer + 1], palettes[index + 1][layer + 1], t - index);
        u.mist.value.lerpColors(palettes[index][Math.max(0,layer - 1)], palettes[index + 1][Math.max(0,layer - 1)], t - index);
      });
      renderer.render(scene, camera);
    },
    dispose() {
      mountains.forEach(({geometry,material}) => { geometry.dispose(); material.dispose(); });
      renderer.domElement.remove();
      renderer.dispose();
    },
  };
}
