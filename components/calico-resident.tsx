'use client';

import { Sculpt, Strand } from './sculpt';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type RefObject } from 'react';
import * as THREE from 'three';

type V3 = [number, number, number];

function Form({
  at = [0, 0, 0],
  scale = [1, 1, 1],
  color,
  rotation = [0, 0, 0],
}: {
  at?: V3;
  scale?: V3;
  color: string;
  rotation?: V3;
}) {
  return (
    <mesh
      position={at}
      scale={scale}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <sphereGeometry args={[1, 36, 26]} />
      <meshStandardMaterial color={color} roughness={0.88} />
    </mesh>
  );
}

// Soft-edged patches follow the skin, including the flanks and haunches.
function forehead(x: number, y: number, z: number) {
  const patch = Math.hypot((Math.abs(x) - 0.134) / 0.11, (y - 0.113) / 0.115);
  const edge = patch + 0.05 * Math.sin(87 * x + 64 * z);
  return new THREE.Color('#f8ebd5').lerp(
    new THREE.Color(x < 0 ? '#544239' : '#c78b53'),
    1 - THREE.MathUtils.smoothstep(edge, 0.92, 1.08),
  );
}
function FurCoat() {
  const geometry = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 96, 72);
    const p = g.attributes.position;
    const colors = [];
    const c = new THREE.Color(),
      tan = new THREE.Color('#c48348'),
      charcoal = new THREE.Color('#544a42');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const arch = Math.exp(-((z + 0.52) ** 2) / 0.12);
      const rib = Math.exp(-((z - 0.5) ** 2) / 0.16);
      p.setXYZ(
        i,
        x * (0.17 + 0.048 * arch + 0.027 * rib),
        0.443 + y * (0.195 + 0.031 * arch + 0.021 * rib) + 0.022 * arch,
        z * 0.474 - 0.036,
      );
      const edge = 0.036 * Math.sin(16 * x + 3 * z) * Math.cos(19 * y);
      const saddle = Math.hypot((z + 0.47) / 0.46, (y - 0.74) / 0.83);
      const spot = Math.hypot((z - 0.41) / 0.32, (y - 0.54 + 0.27 * x) / 0.53);
      const hip = Math.hypot((z + 0.67) / 0.35, (y - 0.1 - 0.27 * x) / 0.53);
      c.set('#f3e6ce')
        .lerp(tan, 1 - THREE.MathUtils.smoothstep(saddle + edge, 0.9, 1.05))
        .lerp(
          charcoal,
          1 -
            THREE.MathUtils.smoothstep(Math.min(spot, hip) + edge, 0.87, 1.06),
        );
      colors.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.94} />
    </mesh>
  );
}

function FluidTail({ reduced }: { reduced: boolean }) {
  const phase = useRef(0);
  const mesh = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(1, 1, 14, 36);
    g.deleteAttribute('uv');
    const colors = new Float32Array(g.attributes.position.count * 3);
    const color = new THREE.Color();
    for (let row = 0; row <= 36; row++) {
      for (let col = 0; col <= 14; col++) {
        color.set(
          row / 36 > 0.8 ? '#4e4a3c' : row / 36 > 0.4 ? '#b47f53' : '#946340',
        );
        colors.set([color.r, color.g, color.b], (row * 15 + col) * 3);
      }
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, dt) => {
    if (!mesh.current) return;
    if (!reduced) phase.current += dt;
    const liveGeometry = mesh.current.geometry;
    const p = liveGeometry.attributes.position;
    for (let row = 0; row <= 36; row++) {
      const t = row / 36;
      const radius =
        (0.055 + Math.sin(t * Math.PI) * 0.012) *
        Math.sqrt(1 - Math.pow(t, 15));
      for (let col = 0; col <= 14; col++) {
        const angle = (col / 14) * Math.PI * 2;
        p.setXYZ(
          row * 15 + col,
          Math.sin(phase.current * 0.85 + t * 2.5) * 0.23 * t +
            Math.cos(angle) * radius,
          0.02 +
            (1 - Math.cos(t * 2.88)) * 0.318 +
            Math.sin(angle) * radius * Math.cos(t * 2.88),
          -Math.sin(t * 2.88) * 0.322 +
            Math.sin(angle) * radius * Math.sin(t * 2.88),
        );
      }
    }
    p.needsUpdate = true;
    liveGeometry.computeVertexNormals();
    liveGeometry.computeBoundingSphere();
  });

  return (
    <mesh ref={mesh} geometry={geometry} position={[0, 0.48, -0.43]} castShadow>
      <meshStandardMaterial
        vertexColors
        roughness={1}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function Calico({
  speed,
  reduced,
}: {
  speed: RefObject<number>;
  reduced: boolean;
}) {
  const legs = useRef<(THREE.Group | null)[]>([]);
  const head = useRef<THREE.Group>(null),
    body = useRef<THREE.Group>(null);
  const phase = useRef(0);
  const paws = useRef<(THREE.Group | null)[]>([]);
  const eyes = useRef<THREE.Group | null>(null);
  const gait = useRef(0);
  useFrame((_, dt) => {
    if (reduced) return;
    phase.current += dt;
    const t = phase.current,
      walk = Math.min(1, speed.current / 0.5);
    gait.current += Math.min(0.06, dt) * speed.current * 13;
    legs.current.forEach((leg, i) => {
      if (!leg) return;
      const a =
        gait.current + i * Math.PI + (i > 1 ? Math.PI : 0) + (i % 2) * 0.38;
      const lift = Math.max(0, Math.cos(a)) * walk;
      leg.rotation.x = Math.sin(a) * 0.36 * walk;
      leg.position.y = 0.416 + 0.028 * lift;
      if (paws.current[i])
        paws.current[i]!.rotation.x = -leg.rotation.x - 0.18 * lift;
    });
    if (eyes.current)
      eyes.current.scale.y =
        1 - 0.92 * Math.max(0, 1 - Math.abs((t % 5.6) - 0.16) / 0.15);
    if (head.current) {
      head.current.rotation.y = Math.sin(t * 0.8) * 0.18;
      head.current.rotation.x = Math.sin(t * 1.3) * 0.025;
    }
    if (body.current) {
      body.current.position.y = Math.sin(t * 14) * 0.006 * walk;
      body.current.rotation.z = Math.sin(t * 7) * 0.015 * walk;
    }
  });

  return (
    <group scale={0.86}>
      <group ref={body}>
        <FurCoat />
        <Form
          at={[0, 0.481, 0.31]}
          scale={[0.174, 0.206, 0.16]}
          color="#f6ead5"
        />
        <group ref={head} position={[0, 0.61, 0.405]}>
          <Sculpt
            color="#ffffff"
            marking={forehead}
            sections={[
              [-0.153, 0, 0, 0.043],
              [-0.134, 0.081, 0.085, 0.042],
              [-0.103, 0.145, 0.12, 0.025],
              [-0.04, 0.186, 0.153],
              [0.022, 0.186, 0.15],
              [0.087, 0.166, 0.138],
              [0.139, 0.119, 0.094],
              [0.163, 0.058, 0.057],
              [0.168, 0, 0],
            ]}
          />
          {[-1, 1].map((side) => (
            <group key={side}>
              <group
                position={[side * 0.114, 0.086, -0.017]}
                rotation={[0, side * 0.21, -side * 0.34]}
              >
                <Sculpt
                  color={side < 0 ? '#544239' : '#c78b53'}
                  sections={[
                    [-0.042, 0.094, 0.063],
                    [0.01, 0.087, 0.061],
                    [0.067, 0.069, 0.04],
                    [0.123, 0.035, 0.022],
                    [0.16, 0.014, 0.01],
                    [0.17, 0, 0],
                  ]}
                />
                <group position={[0, 0.008, 0.058]} rotation={[-0.32, 0, 0]}>
                  <Sculpt
                    color="#df9d87"
                    sections={[
                      [0.01, 0, 0],
                      [0.029, 0.052, 0.009],
                      [0.065, 0.041, 0.008],
                      [0.12, 0.009, 0.006],
                      [0.124, 0, 0],
                    ]}
                  />
                </group>
              </group>
              <Form
                at={[side * 0.047, -0.062, 0.145]}
                scale={[0.061, 0.045, 0.042]}
                color="#fff3df"
              />
              {[-1, 0, 1].map((j) => (
                <Strand
                  key={j}
                  path={[
                    [side * 0.06, -0.061 + j * 0.01, 0.18],
                    [side * 0.135, -0.044 + j * 0.027, 0.2],
                    [side * 0.268, -0.054 + j * 0.054, 0.18],
                  ]}
                  radius={0.0018}
                  color="#eee0c7"
                />
              ))}
              <Strand
                path={[
                  [0, -0.068, 0.188],
                  [side * 0.022, -0.082, 0.186],
                  [side * 0.046, -0.077, 0.184],
                ]}
                radius={0.0033}
                color="#764f40"
              />
            </group>
          ))}
          <group ref={eyes}>
            {[-1, 1].map((side) => (
              <group
                key={side}
                position={[side * 0.079, 0.01, 0.141]}
                rotation={[0, side * 0.35, side * 0.1]}
              >
                <Form scale={[0.047, 0.044, 0.019]} color="#47352a" />
                <Form
                  at={[0, -0.002, 0.009]}
                  scale={[0.041, 0.039, 0.016]}
                  color="#acba6d"
                />
                <Form
                  at={[0, 0.002, 0.019]}
                  scale={[0.021, 0.035, 0.011]}
                  color="#18201a"
                />
                <Form
                  at={[-0.012, 0.016, 0.029]}
                  scale={[0.0085, 0.009, 0.004]}
                  color="#fffaee"
                />
                <Form
                  at={[0.012, -0.014, 0.029]}
                  scale={[0.003, 0.003, 0.002]}
                  color="#dddcc1"
                />
              </group>
            ))}
          </group>
          <Form
            at={[0, -0.037, 0.157]}
            scale={[0.037, 0.058, 0.023]}
            color="#f8ecd9"
          />
          <group position={[0, -0.054, 0.186]}>
            <Sculpt
              color="#c98273"
              sections={[
                [0, 0, 0],
                [0.006, 0.015, 0.012],
                [0.022, 0.027, 0.014],
                [0.029, 0.015, 0.009],
                [0.03, 0, 0],
              ]}
            />
          </group>
        </group>
        <mesh position={[0, 0.513, 0.364]} rotation={[0.87, 0, 0]}>
          <torusGeometry args={[0.168, 0.015, 12, 40]} />
          <meshStandardMaterial color="#863d32" />
        </mesh>
        <Form
          at={[0, 0.385, 0.489]}
          scale={[0.026, 0.032, 0.018]}
          color="#b99d61"
        />
        <FluidTail reduced={reduced} />
      </group>
      {[-1, 1].flatMap((side, i) =>
        [-0.28, 0.27].map((z, j) => (
          <group
            key={side + ',' + z}
            ref={(el) => {
              legs.current[i * 2 + j] = el;
            }}
            position={[side * 0.121, 0.416, z]}
          >
            <Sculpt
              color={i === 1 && j === 0 ? '#655042' : '#f1e5d1'}
              sections={[
                [-0.38, 0, 0],
                [-0.358, 0.048, 0.049],
                [-0.28, 0.047, 0.048, j ? 0 : -0.042],
                [-0.19, 0.057, 0.056, j ? -0.01 : -0.047],
                [
                  -0.105,
                  j ? 0.067 : 0.082,
                  j ? 0.071 : 0.092,
                  j ? -0.01 : 0.005,
                ],
                [0.019, 0.082, j ? 0.085 : 0.113],
                [0.103, 0.062, 0.068],
                [0.138, 0, 0],
              ]}
            />
            <group
              ref={(el) => {
                paws.current[i * 2 + j] = el;
              }}
              position={[0, -0.363, 0.024]}
            >
              <Form scale={[0.064, 0.047, 0.086]} color="#f9edd7" />
              {[-1, 0, 1].map((k) => (
                <Form
                  key={k}
                  at={[k * 0.031, -0.012, 0.056]}
                  scale={[0.027, 0.031, 0.042]}
                  color="#f9edd7"
                />
              ))}
            </group>
          </group>
        )),
      )}
    </group>
  );
}
