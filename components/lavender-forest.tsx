'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const skipFlowerPicking = () => {};
const BLOOMS = 11000;
const TREES = 42;
type Placement = { x: number; z: number; scale: number; angle: number };
function randomSource(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Instanced plants share one wind clock. Only a uniform changes each frame;
// the GPU bends the stems, flower spikes and canopies together.
function windMaterial(
  color: string,
  strength: number,
  clock: { value: number },
) {
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.92,
    side: THREE.DoubleSide,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.gardenTime = clock;
    shader.vertexShader = 'uniform float gardenTime;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 root = instanceMatrix[3].xz;
        float phase = dot(root, vec2(0.57, -0.24));
        float gust = 0.78 + 0.22 * sin(gardenTime * 0.82 - phase * 0.48);
        float wave = sin(gardenTime * 1.95 - phase);
        float ripple = sin(gardenTime * 3.4 - phase * 1.6 + root.y * 0.26);
        float lean = ${strength.toFixed(3)} * gust * (0.28 + wave + 0.27 * ripple);
        float height = max(position.y, 0.0);
        float bend = height * (0.35 + 0.65 * min(height, 1.0));
        // Convert the breeze to each plant's local axes so rotated stems
        // bend together. Keep roots fixed and lower tips as they lean.
        vec3 breeze = vec3(lean, -0.5 * lean * lean, -0.38 * lean);
        mat3 axes = mat3(instanceMatrix);
        transformed += bend * (breeze * axes) / length(axes[1]);
      #endif
    `,
    );
  };
  material.customProgramCacheKey = () => 'garden-wind-' + strength;
  return material;
}

export function LavenderForest({
  reduced,
  night,
  windowBed = false,
}: {
  reduced: boolean;
  night: boolean;
  windowBed?: boolean;
}) {
  const compact = useThree((state) => state.size.width <= 800);
  const limit = windowBed ? (compact ? 750 : 1500) : compact ? 5500 : BLOOMS;
  const flowerRef = useRef<THREE.InstancedMesh>(null);
  const stemRef = useRef<THREE.InstancedMesh>(null);
  const canopyRef = useRef<THREE.InstancedMesh>(null);
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const foliageRef = useRef<THREE.InstancedMesh>(null);
  const fireflyRef = useRef<THREE.InstancedMesh>(null);
  const butterflies = useRef<THREE.Group>(null);
  const clock = useMemo(() => new THREE.Uniform(0), []);
  const time = useRef(clock);
  const dummyRef = useRef(new THREE.Object3D());
  const materials = useMemo(
    () => ({
      flower: windMaterial('#ffffff', 0.205, clock),
      stem: windMaterial('#7f937d', 0.205, clock),
      canopy: windMaterial('#ffffff', 0.04, clock),
    }),
    [clock],
  );
  const flowers = useMemo(() => {
    const random = randomSource(739);
    const positions: Placement[] = [];
    let sampled = 0;
    let cluster = 0;
    const plant = (x: number, z: number, capacity = Infinity) => {
      const stems = windowBed ? 30 : 18;
      // Thin whole bushes evenly, still consuming the original random
      // sequence so all remaining plants stay in their previous positions.
      const omit = !windowBed && cluster % 5 === 2;
      cluster++;
      for (let j = 0; j < stems && sampled < capacity; j++) {
        sampled++;
        const scale = 0.62 + random() * 0.36;
        if (omit) continue;
        const a = j * 2.399,
          r = Math.sqrt(j / stems) * (windowBed ? 0.48 : 0.72);
        positions.push({
          x: x + Math.cos(a) * r,
          z: z + Math.sin(a) * r,
          scale,
          angle: a,
        });
      }
    };
    while (sampled < limit) {
      const x = windowBed ? 8.1 + random() * 22 : random() * 51 - 25.5,
        z = windowBed ? random() * 17 - 8.5 : random() * 37 - 5;
      // The house, courtyard, reflecting pool and front approach remain clear.
      if (!windowBed && Math.abs(x) < 11.7 && z < 19.5) continue;
      if (
        !windowBed &&
        Math.abs(x + 3.3 + Math.sin(z * 0.1) * 1.5) < 2.8 &&
        z >= 18
      )
        continue;
      const row = Math.sin(x * 0.55 + Math.sin(z * 0.085) * 2);
      if (!windowBed && row < -0.42 && z > 19) continue;
      // A meandering gravel ribbon and generous gaps separate the low bushes.
      if (windowBed && Math.abs(x - 13.5 - Math.sin(z * 0.22) * 1.5) < 1.15)
        continue;
      plant(x, z, limit);
    }
    // Extra pockets follow the approach and the front edge of the pool.
    // Keep the original garden seed and the same 18-stem clusters.
    if (!windowBed) {
      const scatter = randomSource(328);
      for (let band = 0; band < 5; band++) {
        for (let i = 0; i < 21; i++) {
          const x = -1.25 + i * 0.74 + (scatter() - 0.5) * 0.53;
          const z =
            18.1 +
            band * 1.23 +
            Math.sin(0.87 * x + band) * 0.28 +
            scatter() * 0.35;
          if (Math.abs(x + 3.3 + Math.sin(z * 0.1) * 1.5) < 2.9) continue;
          if (band > 0 && scatter() < 0.19) continue;
          plant(x, z);
        }
      }
      for (let i = 0; i < 16; i++) {
        const z = 18.6 + i * 0.72;
        plant(-6.4 - 1.5 * Math.sin(z * 0.1) - scatter() * 0.26, z);
      }
    }
    return positions;
  }, [limit, windowBed]);
  const count = flowers.length;
  const trees = useMemo(() => {
    const random = randomSource(812);
    return Array.from({ length: TREES }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      return {
        x: side * (16 + random() * 23),
        z: -23 + random() * (side === 1 ? 36 : 46),
        scale: 1.05 + random() * 1.7,
        angle: random() * Math.PI * 2,
      };
    });
  }, []);
  const spike = useMemo(() => {
    const points = [new THREE.Vector2(0, 0.58)];
    for (let i = 0; i < 6; i++) {
      const y = 0.6 + i * 0.066,
        r = 0.067 * (1 - i * 0.115);
      points.push(
        new THREE.Vector2(r * 0.72, y),
        new THREE.Vector2(r, y + 0.018),
        new THREE.Vector2(r * 0.58, y + 0.052),
      );
    }
    points.push(new THREE.Vector2(0, 1.015));
    return new THREE.LatheGeometry(points, 7);
  }, []);
  const stem = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.009, 0.016, 0.78, 3, 3);
    g.translate(0, 0.39, 0);
    const pieces: THREE.BufferGeometry[] = [g];
    for (let i = 0; i < 6; i++) {
      const leaf = new THREE.PlaneGeometry(0.055, 0.3, 1, 2);
      const positions = leaf.attributes.position;
      for (let j = 0; j < positions.count; j++) {
        if (Math.abs(positions.getY(j)) > 0.1) positions.setX(j, 0);
      }
      leaf.rotateZ((i % 2 ? 1 : -1) * 0.55);
      leaf.translate((i % 2 ? 1 : -1) * 0.08, 0.12 + i * 0.044, 0);
      leaf.rotateY(i * 2.399);
      pieces.push(leaf);
    }
    const merged = mergeGeometries(pieces);
    pieces.forEach((piece) => piece.dispose());
    return merged;
  }, []);
  const crown = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 12, 9);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const r = 1 + 0.1 * Math.sin(x * 13 + y * 7) * Math.cos(z * 11);
      p.setXYZ(i, x * r, y * r + 1.45, z * r);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => {
    const dummy = new THREE.Object3D(),
      color = new THREE.Color();
    flowers.forEach((p, i) => {
      dummy.position.set(p.x, -0.5, p.z);
      dummy.rotation.set(0.07 * Math.cos(i), p.angle, 0.13 * Math.sin(i));
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      flowerRef.current?.setMatrixAt(i, dummy.matrix);
      stemRef.current?.setMatrixAt(i, dummy.matrix);
      if (windowBed && i % 30 === 0) {
        dummy.position.set(p.x, -0.36, p.z);
        dummy.rotation.set(0, p.angle, 0);
        dummy.scale.set(0.49, 0.24, 0.46);
        dummy.updateMatrix();
        foliageRef.current?.setMatrixAt(i / 30, dummy.matrix);
      }
      color.set(
        ['#9b7ac6', '#7e5aac', '#a48ace', '#e2becf', '#e6e3cd'][
          Math.floor(i / (windowBed ? 30 : 18)) % 5
        ],
      );
      flowerRef.current?.setColorAt(i, color);
    });
    trees.forEach((p, i) => {
      dummy.position.set(p.x, 0.4 * p.scale - 0.5, p.z);
      dummy.rotation.set(0.04 * Math.sin(i), p.angle, 0.04 * Math.cos(i));
      dummy.scale.set(p.scale, p.scale, p.scale);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(i, dummy.matrix);
      for (let j = 0; j < 7; j++) {
        const a = j * 2.399;
        dummy.position.set(
          p.x + Math.cos(a) * 0.36 * p.scale,
          -0.5 + (j % 3) * 0.1,
          p.z + Math.sin(a) * 0.36 * p.scale,
        );
        dummy.rotation.set(0, p.angle + a, 0);
        dummy.scale.set(
          p.scale * (0.54 + (j % 2) * 0.12),
          p.scale * 0.6,
          p.scale * 0.5,
        );
        dummy.updateMatrix();
        canopyRef.current?.setMatrixAt(i * 7 + j, dummy.matrix);
        canopyRef.current?.setColorAt(
          i * 7 + j,
          color.set(['#90947e', '#858576', '#a295ae', '#9989ad'][j % 4]),
        );
      }
    });
    [flowerRef, stemRef, foliageRef, canopyRef, trunkRef].forEach((ref) => {
      if (!ref.current) return;
      ref.current.instanceMatrix.needsUpdate = true;
      if (ref.current.instanceColor)
        ref.current.instanceColor.needsUpdate = true;
      ref.current.computeBoundingSphere();
    });
  }, [flowers, trees, windowBed]);
  useEffect(
    () => () => {
      spike.dispose();
      stem.dispose();
      crown.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    },
    [spike, stem, crown, materials],
  );
  useFrame((_, dt) => {
    if (!reduced) time.current.value += Math.min(dt, 0.05);
    if (windowBed) return;
    const work = dummyRef.current;
    const t = time.current.value;
    for (let i = 0; i < 180; i++) {
      const a = i * 2.399;
      work.position.set(
        (i % 2 ? -1 : 1) * (13 + (i % 16)) + Math.sin(a + t * 0.06),
        0.4 + ((i * 0.73 + t * 0.07) % 2),
        14 + Math.cos(a + t * 0.04) * 25,
      );
      work.rotation.set(t * 0.7 + i, a + t * 0.3, t + i);
      work.scale.set(0.015, 0.028, 0.01);
      work.updateMatrix();
      work.position.y = 0.5 + Math.sin(t * 0.45 + a) * 0.4 + (i % 4) * 0.45;
      work.scale.setScalar(0.012 + (1 + Math.sin(t * 1.5 + i)) * 0.015);
      work.updateMatrix();
      fireflyRef.current?.setMatrixAt(i, work.matrix);
    }
    if (fireflyRef.current)
      fireflyRef.current.instanceMatrix.needsUpdate = true;
    butterflies.current?.children.forEach((butterfly, i) => {
      const a = t * (0.14 + (i % 3) * 0.025) + i * 2.399;
      butterfly.position.set(
        (i % 2 ? -1 : 1) * (13 + (i % 4) * 2) + Math.sin(a) * 2,
        1.15 + Math.sin(a * 2) * 0.65,
        17 + Math.cos(a) * (5 + (i % 5)),
      );
      butterfly.rotation.y = -a;
      butterfly.children.forEach((wing, j) => {
        wing.rotation.y = (j ? -1 : 1) * (0.4 + Math.sin(t * 13 + i) * 0.8);
      });
    });
  });
  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={windowBed ? [23, -0.515, 0] : [0, -0.515, 0]}
        receiveShadow
      >
        <planeGeometry args={windowBed ? [32, 17] : [180, 160]} />
        <meshStandardMaterial
          color={night ? '#343a3e' : windowBed ? '#c5c0aa' : '#c2afa7'}
          roughness={1}
        />
      </mesh>
      <instancedMesh
        ref={flowerRef}
        raycast={skipFlowerPicking}
        args={[spike, materials.flower, count]}
      />
      <instancedMesh
        ref={stemRef}
        raycast={skipFlowerPicking}
        args={[stem, materials.stem, count]}
      />
      {windowBed && (
        <instancedMesh
          ref={foliageRef}
          args={[undefined, undefined, Math.ceil(count / 30)]}
        >
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial color="#889780" roughness={1} />
        </instancedMesh>
      )}
      {!windowBed && (
        <group>
          <GardenHorizon night={night} />
          <GardenBorder />
          <instancedMesh
            ref={canopyRef}
            args={[crown, materials.canopy, TREES * 7]}
          />
          <instancedMesh
            ref={trunkRef}
            args={[undefined, undefined, TREES]}
            castShadow
          >
            <cylinderGeometry args={[0.06, 0.1, 0.8, 7]} />
            <meshStandardMaterial color="#746e67" roughness={1} />
          </instancedMesh>
          <instancedMesh
            ref={fireflyRef}
            args={[undefined, undefined, 180]}
            visible={night}
            frustumCulled={false}
          >
            <sphereGeometry args={[1, 6, 4]} />
            <meshBasicMaterial color="#f9e5af" toneMapped={false} />
          </instancedMesh>
          <group ref={butterflies} visible={!night}>
            {Array.from({ length: 14 }, (_, i) => (
              <group key={i}>
                {[-1, 1].map((side) => (
                  <group key={side}>
                    <mesh
                      position={[side * 0.085, 0, 0]}
                      scale={[0.11, 0.17, 0.015]}
                      rotation={[0, 0, side * -0.45]}
                    >
                      <sphereGeometry args={[1, 8, 6]} />
                      <meshStandardMaterial
                        color={i % 2 ? '#f3dab6' : '#d8bce9'}
                        side={THREE.DoubleSide}
                      />
                    </mesh>
                  </group>
                ))}
              </group>
            ))}
          </group>
        </group>
      )}
    </group>
  );
}

// Curving ridgelines wrap around the estate so parallax is preserved on entry.
function GardenHorizon({ night }: { night: boolean }) {
  const ridges = useMemo(
    () =>
      [32, 48, 64].map((radius, layer) => {
        const g = new THREE.PlaneGeometry(1, 1, 320, 10);
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const a = (p.getX(i) + 0.5) * Math.PI * 2;
          const u = p.getY(i) + 0.5;
          const h =
            3.9 +
            layer * 3.4 +
            Math.sin(a * 5 + layer * 3) * 1.85 +
            Math.cos(a * 10 + layer) * 0.9 +
            Math.sin(19 * a + layer * 7) * 0.52 +
            Math.sin(a * 44) * 0.14;
          const d = radius + 10 * u + Math.cos(a * 8) * 2;
          p.setXYZ(
            i,
            Math.sin(a) * d,
            -0.9 + h * Math.sin((u * Math.PI) / 2),
            8 + Math.cos(a) * d,
          );
        }
        g.computeVertexNormals();
        return g;
      }),
    [],
  );
  useEffect(() => () => ridges.forEach((g) => g.dispose()), [ridges]);
  const sky = useMemo(() => {
    const g = new THREE.SphereGeometry(98, 48, 52);
    const points = g.attributes.position;
    const colors = [];
    const horizon = new THREE.Color(night ? '#594d60' : '#ffe3b1');
    const high = new THREE.Color(night ? '#172539' : '#8bbcca');
    const mid = new THREE.Color(night ? '#303955' : '#fae7ca');
    for (let i = 0; i < points.count; i++) {
      const h = points.getY(i) / 98;
      const c = horizon
        .clone()
        .lerp(mid, THREE.MathUtils.smoothstep(h, -0.1, 0.08))
        .lerp(high, THREE.MathUtils.smoothstep(h, 0.04, 0.43));
      colors.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    return g;
  }, [night]);
  useEffect(() => () => sky.dispose(), [sky]);
  return (
    <group>
      <mesh geometry={sky} position={[0, 3, 8]}>
        <meshBasicMaterial
          side={THREE.BackSide}
          toneMapped={false}
          vertexColors
          fog={false}
        />
      </mesh>
      {ridges.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshBasicMaterial
            color={
              (night
                ? ['#28383c', '#383f50', '#514854']
                : ['#b5a4bf', '#c8b9ad', '#e9c7ae'])[i]
            }
            fog={false}
            toneMapped={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

function GardenBorder() {
  const trees = useRef<THREE.InstancedMesh>(null);
  const shrubs = useRef<THREE.InstancedMesh>(null);
  const locations = useMemo(() => {
    const rand = randomSource(342);
    const points: number[][] = [];
    for (let i = 0; i < 72; i++) {
      const a = i * 2.39996;
      const r = 24 + rand() * 9;
      const x = Math.sin(a) * r,
        z = 5 + Math.cos(a) * r;
      if ((z > 16 && x > 0) || z > 22) continue;
      const height = 2 + rand() * 3.9;
      // The north wing extends behind the entrance through all seven rooms.
      if (z < 0 && Math.abs(x) < 12) continue;
      points.push([x, z, height]);
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 6; i++)
        points.push([
          side * (12.45 + rand() * 0.7),
          -7 + i * 3.88,
          3.4 + rand() * 2.2,
        ]);
    }
    return points;
  }, []);
  const cypress = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 20, 28);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const scale =
        (1 - y * 0.44) *
        (0.985 + 0.07 * Math.sin(x * 29 + y * 16) * Math.cos(z * 23));
      p.setXYZ(i, x * scale, (y + 1) * 0.5, z * scale);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => () => cypress.dispose(), [cypress]);
  useEffect(() => {
    const node = new THREE.Object3D(),
      paint = new THREE.Color();
    const rand = randomSource(234);
    locations.forEach(([x, z, h], i) => {
      node.position.set(x, -0.53, z);
      node.scale.set(h * 0.115, h, h * 0.112);
      node.rotation.y = i * 1.24;
      node.updateMatrix();
      trees.current!.setMatrixAt(i, node.matrix);
      trees.current!.setColorAt(
        i,
        paint.set(['#737361', '#717569', '#837f71', '#5f6962'][i % 4]),
      );
    });
    for (let i = 0; i < 420; i++) {
      const x =
        i < 150 ? (i % 2 ? 1 : -1) * (11.8 + rand() * 2) : (rand() - 0.5) * 52;
      const z = i < 150 ? rand() * 25 - 8 : 19.5 + rand() * 16;
      const path = Math.abs(x + 3.3 + 1.5 * Math.sin(z * 0.1));
      const size = z > 18 && path < 3 ? 0 : 0.28 + rand() * 0.68;
      node.position.set(x, -0.48, z);
      node.scale.set(size, size * (0.4 + rand() * 0.5), size * 0.86);
      node.rotation.y = i;
      node.updateMatrix();
      shrubs.current!.setMatrixAt(i, node.matrix);
      shrubs.current!.setColorAt(
        i,
        paint.set(
          ['#94a274', '#a5a575', '#75855f', '#a6a178', '#8e9472'][i % 5],
        ),
      );
    }
    for (const mesh of [trees.current!, shrubs.current!]) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor!.needsUpdate = true;
      mesh.computeBoundingSphere();
    }
  }, [locations]);
  return (
    <group>
      <instancedMesh
        ref={trees}
        args={[cypress, undefined, locations.length]}
        castShadow
      >
        <meshStandardMaterial roughness={1} />
      </instancedMesh>
      <instancedMesh
        ref={shrubs}
        args={[undefined, undefined, 420]}
        receiveShadow
      >
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial roughness={1} />
      </instancedMesh>
    </group>
  );
}
