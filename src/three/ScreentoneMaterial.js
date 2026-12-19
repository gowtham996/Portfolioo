import * as THREE from 'three'
import { shaderMaterial } from '@react-three/drei'
import { extend } from '@react-three/fiber'

/**
 * Manga "screentone" shading.
 *
 * Instead of smooth Lambert shading, the surface is shaded with a rotated
 * screen-space grid of ink dots whose radius grows with shadow depth (N·L).
 * The dot grid is fixed to the screen — objects move *behind* the tone
 * sheet, exactly like halftone in a printed manga panel. A rim term pulls
 * ink toward the silhouette so forms read even against cream paper.
 */
export const ScreentoneMaterial = shaderMaterial(
  {
    uInk: new THREE.Color('#0e0d0b'),
    uPaper: new THREE.Color('#f5f2ec'),
    uLight: new THREE.Vector3(0.55, 0.85, 1.0),
    uCell: 6.5, // screen px per halftone cell (at dpr 1)
    uDpr: 1,
    uOpacity: 1,
    uRim: 0.55,
  },
  /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewDir = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,
  /* glsl */ `
    uniform vec3 uInk;
    uniform vec3 uPaper;
    uniform vec3 uLight;
    uniform float uCell;
    uniform float uDpr;
    uniform float uOpacity;
    uniform float uRim;
    varying vec3 vNormal;
    varying vec3 vViewDir;

    void main() {
      vec3 n = normalize(vNormal);
      float nl = dot(n, normalize(uLight));
      // 0 = fully lit, 1 = deep shadow
      float shade = 1.0 - smoothstep(-0.35, 0.8, nl);
      float rim = pow(1.0 - max(dot(n, normalize(vViewDir)), 0.0), 2.6);
      shade = clamp(shade + rim * uRim, 0.0, 1.0);

      // 45° rotated screen-space dot grid
      float cell = uCell * uDpr;
      float a = 0.7853981634;
      vec2 p = gl_FragCoord.xy;
      vec2 r = vec2(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a)) / cell;
      vec2 f = fract(r) - 0.5;
      float d = length(f);
      float radius = shade * 0.74;
      float aa = fwidth(d) * 1.25;
      float dots = 1.0 - smoothstep(radius - aa, radius + aa, d);
      // deep shadow: dots merge into solid ink
      dots = max(dots, smoothstep(0.9, 1.0, shade));

      vec3 col = mix(uPaper, uInk, dots);
      gl_FragColor = vec4(col, uOpacity);
      #include <colorspace_fragment>
    }
  `,
)

extend({ ScreentoneMaterial })
