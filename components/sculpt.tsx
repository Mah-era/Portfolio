import { useMemo, useEffect } from 'react';
import * as THREE from 'three';

type Point = [number, number, number];
// Each section gives height, half-width, depth and forward offset.
type Section = [number, number, number, number?];
export function Sculpt({
  sections,
  color,
  folds = 0,
  tilt = 0,
  marking,
}: {
  sections: Section[];
  color: string;
  folds?: number;
  tilt?: number;
  marking?: (x: number, y: number, z: number) => THREE.Color;
}) {
  const geometry = useMemo(() => {
    const outline = new THREE.CatmullRomCurve3(
      sections.map(([y, w, d]) => new THREE.Vector3(w, y, d)),
      false,
      'catmullrom',
      0.38,
    );
    const centre = new THREE.SplineCurve(
      sections.map(([y, , , z]) => new THREE.Vector2(z ?? 0, y)),
    );
    const count = 48,
      steps = 40,
      vertices = [],
      indices = [];
    for (let row = 0; row <= steps; row++) {
      const t = row / steps;
      const { x: w, y, z: d } = outline.getPoint(t);
      const forward = centre.getPoint(t).x;
      for (let j = 0; j < count; j++) {
        const angle = (j * 2 * Math.PI) / count;
        const r = 1 + folds * Math.cos(9 * angle + 10 * y) * (1 - t);
        vertices.push(
          Math.sin(angle) * Math.max(0.0001, w) * r + y * tilt,
          y,
          forward + Math.cos(angle) * Math.max(0.0001, d) * r,
        );
        if (row === steps) continue;
        const a = row * count + j,
          b = row * count + ((j + 1) % count);
        indices.push(a, b, a + count, b, b + count, a + count);
      }
    }
    const mesh = new THREE.BufferGeometry();
    mesh.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(vertices, 3),
    );
    if (marking) {
      const colors = [];
      for (let i = 0; i < vertices.length; i += 3) {
        const c = marking(vertices[i], vertices[i + 1], vertices[i + 2]);
        colors.push(c.r, c.g, c.b);
      }
      mesh.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    }
    mesh.setIndex(indices);
    mesh.computeVertexNormals();
    return mesh;
  }, [sections, folds, tilt, marking]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        color={color}
        vertexColors={!!marking}
        roughness={0.79}
      />
    </mesh>
  );
}

export function Strand({
  path,
  radius,
  color,
  taper = 0.15,
  depth = 1,
}: {
  path: Point[];
  radius: number;
  color: string;
  taper?: number;
  depth?: number;
}) {
  const shape = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      path.map((p) => new THREE.Vector3(...p)),
    );
    const mesh = new THREE.TubeGeometry(curve, 24, radius, 10, false);
    const pos = mesh.attributes.position;
    for (let j = 0; j <= 24; j++) {
      const t = j / 24;
      const c = curve.getPointAt(t);
      const width = taper + (1 - taper) * Math.pow(Math.sin(t * Math.PI), 0.55);
      for (let k = j * 11; k < (j + 1) * 11; k++) {
        pos.setXYZ(
          k,
          c.x + (pos.getX(k) - c.x) * width,
          c.y + (pos.getY(k) - c.y) * width,
          c.z + (pos.getZ(k) - c.z) * width * depth,
        );
      }
    }
    mesh.computeVertexNormals();
    return mesh;
  }, [path, radius, taper, depth]);
  useEffect(() => () => shape.dispose(), [shape]);
  return (
    <mesh geometry={shape}>
      <meshStandardMaterial color={color} roughness={0.59} />
    </mesh>
  );
}
