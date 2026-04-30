/* eslint-disable react/no-unknown-property */
import { useRef, useMemo, Suspense, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import gsap from 'gsap'
import { useSceneStore } from '../store/sceneStore'

// ─── Responsive width hook ───────────────────────────────────────────────────
function useWindowWidth() {
    const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200)
    useEffect(() => {
        const handler = () => setWidth(window.innerWidth)
        window.addEventListener('resize', handler, { passive: true })
        return () => window.removeEventListener('resize', handler)
    }, [])
    return width
}

// ─── Camera Controller ──────────────────────────────────────────────────────
const CAM = {
    hero: { pos: [2, 2.5, 13], look: [0, 1.5, 0] },
    solar: { pos: [3.5, 5.5, 9], look: [0.7, 4.8, 0] },
    wind: { pos: [-2.5, 6.8, 8], look: [0, 5.2, 0] },
    vibration: { pos: [5, -2.5, 9], look: [0, -3.8, -2] },
    battery: { pos: [2.5, 0.5, 8], look: [-0.2, -0.3, 0] },
    night: { pos: [1, 2, 13], look: [0.5, 1.5, 0] },
}

function lerp3(v, tx, ty, tz, t) {
    v.x += (tx - v.x) * t; v.y += (ty - v.y) * t; v.z += (tz - v.z) * t
}

function CameraController() {
    const { camera } = useThree()
    const target = useRef(new THREE.Vector3(0, 1.5, 0))
    const scene = useSceneStore(s => s.currentScene)
    const mx = useRef(0), my = useRef(0)
    if (typeof window !== 'undefined') {
        window.onmousemove = e => {
            mx.current = (e.clientX / window.innerWidth - 0.5) * 2
            my.current = (e.clientY / window.innerHeight - 0.5) * 2
        }
    }
    useFrame(() => {
        const cfg = CAM[scene] || CAM.hero
        lerp3(camera.position, cfg.pos[0] + mx.current * 0.5, cfg.pos[1] - my.current * 0.15, cfg.pos[2], 0.04)
        lerp3(target.current, cfg.look[0], cfg.look[1], cfg.look[2], 0.06)
        camera.lookAt(target.current)
    })
    return null
}

// ─── VAWT Helical Blade ─────────────────────────────────────────────────────
function HelicalBlade({ angleOffset }) {
    const geo = useMemo(() => {
        const pts = []
        for (let i = 0; i <= 24; i++) {
            const t = i / 24
            const ang = (angleOffset + t * 50) * Math.PI / 180
            pts.push(new THREE.Vector3(Math.sin(ang) * 0.44, t * 1.7 - 0.85, Math.cos(ang) * 0.44))
        }
        return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.042, 8, false)
    }, [angleOffset])
    return (
        <mesh geometry={geo} castShadow>
            <meshStandardMaterial color="#00aa55" roughness={0.4} metalness={0.2}
                emissive="#003322" emissiveIntensity={0.3} transparent opacity={0.94} side={THREE.DoubleSide} />
        </mesh>
    )
}

function Turbine() {
    const rotRef = useRef()
    const windSpd = useSceneStore(s => s.windSpeed)
    useFrame((_, dt) => { if (rotRef.current) rotRef.current.rotation.y += dt * (0.4 + windSpd * 1.2) })
    return (
        <group position={[0, 5.15, 0]}>
            <mesh><cylinderGeometry args={[0.035, 0.035, 1.8, 8]} /><meshStandardMaterial color="#0d2018" metalness={0.8} roughness={0.3} /></mesh>
            <mesh><sphereGeometry args={[0.19, 14, 14]} /><meshStandardMaterial color="#1f4830" metalness={0.7} roughness={0.3} emissive="#00ff88" emissiveIntensity={0.3} /></mesh>
            <mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.07, 0.14, 0.11, 12]} /><meshStandardMaterial color="#0d2018" metalness={0.8} roughness={0.3} /></mesh>
            <group ref={rotRef}>
                <HelicalBlade angleOffset={0} />
                <HelicalBlade angleOffset={120} />
                <HelicalBlade angleOffset={240} />
            </group>
        </group>
    )
}

// ─── Solar Panel ─────────────────────────────────────────────────────────────
function SolarPanel() {
    const matRef = useRef()
    const solarGlow = useSceneStore(s => s.solarGlow)
    useFrame(() => { if (matRef.current) matRef.current.emissiveIntensity = 0.15 + solarGlow * 0.85 })
    return (
        <group position={[0.75, 4.0, 0]} rotation={[0, 0, -0.14]}>
            <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.7, 0, 0]}>
                <cylinderGeometry args={[0.038, 0.038, 1.2, 8]} />
                <meshStandardMaterial color="#1e3d2a" metalness={0.75} roughness={0.3} />
            </mesh>
            <mesh position={[-0.62, -0.18, 0]} rotation={[0, 0, -0.32]}>
                <boxGeometry args={[0.04, 0.38, 0.04]} />
                <meshStandardMaterial color="#0d1f14" metalness={0.7} roughness={0.3} />
            </mesh>
            <mesh castShadow><boxGeometry args={[1.45, 0.07, 0.96]} /><meshStandardMaterial color="#1a2a3a" metalness={0.7} roughness={0.4} /></mesh>
            <mesh position={[0, 0.038, 0]}>
                <boxGeometry args={[1.38, 0.018, 0.89]} />
                <meshStandardMaterial ref={matRef} color="#001133" roughness={0.05} metalness={0.1} emissive="#0044cc" emissiveIntensity={0.15} />
            </mesh>
            {[-0.27, 0, 0.27].map((z, i) => <mesh key={i} position={[0, 0.048, z]}><boxGeometry args={[1.35, 0.004, 0.004]} /><meshBasicMaterial color="#001866" transparent opacity={0.5} /></mesh>)}
            {[-0.45, -0.22, 0, 0.22, 0.45].map((x, i) => <mesh key={i} position={[x, 0.048, 0]}><boxGeometry args={[0.004, 0.004, 0.88]} /><meshBasicMaterial color="#001866" transparent opacity={0.5} /></mesh>)}
        </group>
    )
}

// ─── LED Streetlight — Cinematic PBR Night ───────────────────────────────────
function LEDStreetlight() {
    const pt1Ref  = useRef()   // hot point at LED head — main throw
    const pt2Ref  = useRef()   // mid-air fill — softens ground transition
    const pt3Ref  = useRef()   // wide low fill — asphalt edge bleed
    const matRef  = useRef()   // housing emissive
    const lensRef = useRef()   // lens material
    const orbRef  = useRef()   // bright glow orb at bulb
    // IES-style ground: 4 overlapping circles → smooth circular falloff
    const d1Ref = useRef()     // core  r=1.8
    const d2Ref = useRef()     // mid   r=3.5
    const d3Ref = useRef()     // outer r=6.2
    const d4Ref = useRef()     // far feather r=10
    const ledOn = useSceneStore(s => s.ledOn)

    useFrame(({ clock }) => {
        const fl = ledOn ? 1 + Math.sin(clock.elapsedTime * 28) * 0.014 : 0
        const bi = ledOn ? 1 : 0
        if (pt1Ref.current)  pt1Ref.current.intensity  = bi * 14 * fl
        if (pt2Ref.current)  pt2Ref.current.intensity  = bi * 7  * fl
        if (pt3Ref.current)  pt3Ref.current.intensity  = bi * 3.5 * fl
        if (matRef.current)  matRef.current.emissiveIntensity  = bi * 1.0 * fl
        if (lensRef.current) lensRef.current.emissiveIntensity = bi ? (2.8 * fl) : 0.03
        if (orbRef.current)  orbRef.current.emissiveIntensity  = bi * 3.8 * fl
        // IES ground rings
        if (d1Ref.current) d1Ref.current.material.emissiveIntensity = bi * 1.4
        if (d2Ref.current) d2Ref.current.material.emissiveIntensity = bi * 0.80
        if (d3Ref.current) d3Ref.current.material.emissiveIntensity = bi * 0.35
        if (d4Ref.current) d4Ref.current.material.emissiveIntensity = bi * 0.10
    })

    return (
        <>
            <group position={[0, 4.35, 0]}>
                {/* Arm */}
                <mesh rotation={[0, 0, Math.PI / 2]} position={[1.2, 0, 0]}>
                    <cylinderGeometry args={[0.04, 0.04, 2.35, 8]} />
                    <meshStandardMaterial color="#1e3d2a" metalness={0.75} roughness={0.3} />
                </mesh>
                {/* Housing — warm glow when on */}
                <mesh position={[2.3, 0, 0]} castShadow>
                    <boxGeometry args={[0.76, 0.18, 0.4]} />
                    <meshStandardMaterial ref={matRef} color="#0a1e10" metalness={0.5} roughness={0.4} emissive="#fff0c8" emissiveIntensity={0} />
                </mesh>
                {/* Lens — 3200 K warm white */}
                <mesh position={[2.3, -0.085, 0]}>
                    <boxGeometry args={[0.69, 0.018, 0.34]} />
                    <meshStandardMaterial ref={lensRef} color="#fffaee" emissive="#fff4cc" emissiveIntensity={0.03} transparent opacity={0.97} roughness={0.02} />
                </mesh>
                {/* Orb — bright warm bloom source */}
                <mesh position={[2.3, -0.085, 0]}>
                    <sphereGeometry args={[0.22, 16, 16]} />
                    <meshStandardMaterial ref={orbRef} color="#fff8e0" emissive="#ffcc55"
                        emissiveIntensity={0} transparent opacity={0.92}
                        roughness={0} metalness={0}
                        blending={THREE.AdditiveBlending} depthWrite={false} />
                </mesh>
                {/* 3 physically-stacked point lights — no visible geometry, light surfaces only */}
                <pointLight ref={pt1Ref} position={[2.3, -0.15, 0]} intensity={0} color="#fff4e0" distance={26} decay={1.5} />
                <pointLight ref={pt2Ref} position={[2.3, -2.0,  0]} intensity={0} color="#ffe8b0" distance={20} decay={1.8} />
                <pointLight ref={pt3Ref} position={[2.3, -3.5,  0]} intensity={0} color="#ffd080" distance={16} decay={2.2} />
            </group>

            {/* ── IES-style ground illumination: 4 circles → natural circular falloff ── */}
            {/* No hard cone — brightness drops via inverse-square from centre outward */}
            <mesh ref={d1Ref} rotation={[-Math.PI / 2, 0, 0]} position={[2.3, -4.42, 0]}>
                <circleGeometry args={[1.8, 48]} />
                <meshStandardMaterial color="#fffce8" emissive="#ffff99" emissiveIntensity={0}
                    transparent opacity={0.62} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
            <mesh ref={d2Ref} rotation={[-Math.PI / 2, 0, 0]} position={[2.3, -4.43, 0]}>
                <circleGeometry args={[3.5, 48]} />
                <meshStandardMaterial color="#fff0c0" emissive="#ffdd77" emissiveIntensity={0}
                    transparent opacity={0.38} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
            <mesh ref={d3Ref} rotation={[-Math.PI / 2, 0, 0]} position={[2.3, -4.44, 0]}>
                <circleGeometry args={[6.2, 48]} />
                <meshStandardMaterial color="#ffd890" emissive="#ffcc55" emissiveIntensity={0}
                    transparent opacity={0.20} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
            <mesh ref={d4Ref} rotation={[-Math.PI / 2, 0, 0]} position={[2.3, -4.45, 0]}>
                <circleGeometry args={[10.0, 48]} />
                <meshStandardMaterial color="#ffb870" emissive="#ffaa44" emissiveIntensity={0}
                    transparent opacity={0.07} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
        </>
    )
}

// ─── Battery Unit ─────────────────────────────────────────────────────────────
function BatteryUnit() {
    const fillRef = useRef(), outerRef = useRef()
    const level = useSceneStore(s => s.batteryLevel)
    useFrame(({ clock }) => {
        const p = 0.2 + Math.sin(clock.elapsedTime * 2) * 0.1
        if (outerRef.current) outerRef.current.emissiveIntensity = p * (0.2 + level * 0.7)
        if (fillRef.current) {
            const h = 0.01 + level * 0.84
            fillRef.current.scale.y = h * 100
            fillRef.current.position.y = -0.44 + h / 2 + 0.01
        }
    })
    return (
        <group position={[-0.26, -0.5, 0]}>
            <mesh><boxGeometry args={[0.24, 0.88, 0.24]} /><meshStandardMaterial ref={outerRef} color="#0d2218" metalness={0.6} roughness={0.4} emissive="#00ff44" emissiveIntensity={0.2} /></mesh>
            {[-0.06, 0.06].map((x, i) => <mesh key={i} position={[x, 0.46, 0]}><boxGeometry args={[0.06, 0.05, 0.1]} /><meshStandardMaterial color="#00ff88" metalness={0.9} roughness={0.2} /></mesh>)}
            <mesh ref={fillRef} position={[0, -0.44, 0]} scale={[0.85, 0.01, 0.85]}><boxGeometry args={[0.2, 0.86, 0.2]} /><meshBasicMaterial color="#00ff66" transparent opacity={0.88} /></mesh>
        </group>
    )
}

// ─── Charge Controller ────────────────────────────────────────────────────────
function ChargeController() {
    const matRef = useRef()
    useFrame(({ clock }) => { if (matRef.current) matRef.current.emissiveIntensity = 0.3 + Math.abs(Math.sin(clock.elapsedTime * 2.5)) * 0.5 })
    return (
        <group position={[0.28, 0.58, 0]}>
            <mesh><boxGeometry args={[0.21, 0.21, 0.13]} /><meshStandardMaterial ref={matRef} color="#0a140d" metalness={0.5} roughness={0.4} emissive="#a78bfa" emissiveIntensity={0.3} /></mesh>
            <mesh position={[0.09, 0.08, 0.07]}><sphereGeometry args={[0.015, 8, 8]} /><meshBasicMaterial color="#00ff88" /></mesh>
        </group>
    )
}

// ─── Vibration Base ──────────────────────────────────────────────────────────
function VibrationBase() {
    const ringsRef = useRef([])
    const matRef = useRef()
    const active = useSceneStore(s => s.vibrationActive)
    useFrame(({ clock }) => {
        if (matRef.current) matRef.current.emissiveIntensity = active ? 0.4 + Math.sin(clock.elapsedTime * 4) * 0.2 : 0.05
        ringsRef.current.forEach((r, i) => {
            if (!r) return
            if (!active) { r.material.opacity = 0; return }
            const t = ((clock.elapsedTime * 0.85) + i / 5) % 1
            r.scale.setScalar(1 + t * 7)
            r.material.opacity = Math.max(0, (1 - t) * 0.65)
        })
    })
    return (
        <group position={[0, -4.25, 0]}>
            <mesh><cylinderGeometry args={[0.56, 0.63, 0.22, 18]} /><meshStandardMaterial ref={matRef} color="#1a2a1c" metalness={0.6} roughness={0.4} emissive="#ff6b35" emissiveIntensity={0.05} /></mesh>
            <mesh position={[0, -0.16, 0]}><torusGeometry args={[0.3, 0.025, 8, 24]} /><meshStandardMaterial color="#334433" metalness={0.8} roughness={0.3} /></mesh>
            {[0, 90, 180, 270].map((a, i) => (
                <mesh key={i} position={[Math.sin(a * Math.PI / 180) * 0.34, 0, Math.cos(a * Math.PI / 180) * 0.34]}>
                    <cylinderGeometry args={[0.038, 0.038, 0.14, 8]} />
                    <meshStandardMaterial color="#ccaa00" metalness={0.8} roughness={0.2} emissive="#ffaa00" emissiveIntensity={active ? 0.7 : 0.1} />
                </mesh>
            ))}
            {Array.from({ length: 5 }, (_, i) => (
                <mesh key={i} ref={el => ringsRef.current[i] = el} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.13, 0]}>
                    <ringGeometry args={[0.55, 0.68, 48]} />
                    <meshBasicMaterial color="#ff6b35" transparent opacity={0} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
                </mesh>
            ))}
        </group>
    )
}

// ─── Ground ───────────────────────────────────────────────────────────────────
function Ground() {
    const matRef = useRef()
    const scene = useSceneStore(s => s.currentScene)
    const prog = useSceneStore(s => s.sceneProgress)
    useFrame(() => {
        if (!matRef.current) return
        const solarT = scene === 'solar' ? Math.min(prog * 1.5, 1) : 0
        const nightT = scene === 'night' ? prog : 0
        // Dark near-black base → sunlit grass green during solar
        matRef.current.color.setRGB(
            0.039 + solarT * 0.19 - nightT * 0.02,   // r
            0.098 + solarT * 0.30 - nightT * 0.07,   // g  (green push)
            0.055 + solarT * 0.06 - nightT * 0.04    // b
        )
        // Roughness stays high so no specular glare
    })
    return (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.48, 0]} receiveShadow>
            <planeGeometry args={[60, 60]} />
            <meshStandardMaterial ref={matRef} color="#0a1a0e" roughness={0.95} metalness={0} />
        </mesh>
    )
}

// ─── Road ─────────────────────────────────────────────────────────────────────
function Road() {
    const scene = useSceneStore(s => s.currentScene)
    if (scene !== 'vibration' && scene !== 'battery') return null
    return (
        <group position={[0, -4.44, -3]}>
            {/* Road surface */}
            <mesh receiveShadow>
                <boxGeometry args={[52, 0.07, 4.0]} />
                <meshStandardMaterial color="#111822" roughness={0.95} />
            </mesh>
            {/* Kerbs */}
            <mesh position={[0, 0.06, 1.9]}><boxGeometry args={[52, 0.05, 0.14]} /><meshStandardMaterial color="#454555" roughness={0.8} /></mesh>
            <mesh position={[0, 0.06, -1.9]}><boxGeometry args={[52, 0.05, 0.14]} /><meshStandardMaterial color="#454555" roughness={0.8} /></mesh>
            {/* Lane markings (dashed) */}
            {Array.from({ length: 14 }, (_, i) => (
                <mesh key={i} position={[(i - 7) * 3.6, 0.038, 0]}>
                    <boxGeometry args={[2.0, 0.01, 0.11]} />
                    <meshStandardMaterial color="#dddd44" transparent opacity={0.75} />
                </mesh>
            ))}
            {/* Shoulder markings */}
            {Array.from({ length: 14 }, (_, i) => (
                <mesh key={i} position={[(i - 7) * 3.6, 0.038, 1.55]}>
                    <boxGeometry args={[0.8, 0.01, 0.09]} />
                    <meshStandardMaterial color="#ffffff" transparent opacity={0.4} />
                </mesh>
            ))}
        </group>
    )
}

// ─── Realistic Car ────────────────────────────────────────────────────────────
const WHEEL_Y = -3.96 + 0.14
function RealisticCar({ color, startX, speed, lane = 0, flip = 1 }) {
    const ref = useRef()
    const bounceRef = useRef(0)
    useFrame(({ clock }) => {
        if (!ref.current) return
        ref.current.position.x += speed * flip
        if (flip > 0 && ref.current.position.x > 26) ref.current.position.x = -26
        if (flip < 0 && ref.current.position.x < -26) ref.current.position.x = 26
        bounceRef.current = Math.abs(Math.sin(clock.elapsedTime * 12 + startX * 0.7)) * 0.008
        ref.current.position.y = -3.99 + bounceRef.current
    })
    return (
        <group ref={ref} position={[startX, -3.99, -3 + lane]} rotation={[0, flip < 0 ? Math.PI : 0, 0]}>
            {/* Body */}
            <mesh position={[0, 0.19, 0]} castShadow>
                <boxGeometry args={[1.6, 0.34, 0.74]} />
                <meshStandardMaterial color={color} metalness={0.65} roughness={0.3} />
            </mesh>
            {/* Cabin */}
            <mesh position={[-0.12, 0.49, 0]} castShadow>
                <boxGeometry args={[0.88, 0.28, 0.68]} />
                <meshStandardMaterial color="#1d2e3a" metalness={0.35} roughness={0.4} />
            </mesh>
            {/* Windshield */}
            <mesh position={[0.3, 0.51, 0]}>
                <boxGeometry args={[0.18, 0.22, 0.64]} />
                <meshStandardMaterial color="#aaccee" transparent opacity={0.28} metalness={0.2} roughness={0.05} />
            </mesh>
            {/* Rear window */}
            <mesh position={[-0.55, 0.51, 0]}>
                <boxGeometry args={[0.12, 0.2, 0.6]} />
                <meshStandardMaterial color="#aaccee" transparent opacity={0.22} metalness={0.2} roughness={0.05} />
            </mesh>
            {/* Front bumper */}
            <mesh position={[0.78, 0.12, 0]}>
                <boxGeometry args={[0.05, 0.16, 0.7]} />
                <meshStandardMaterial color="#0f1f14" metalness={0.5} roughness={0.5} />
            </mesh>
            {/* Headlights */}
            {[0.28, -0.28].map((z, i) => (
                <mesh key={i} position={[0.79, 0.2, z]}>
                    <boxGeometry args={[0.03, 0.07, 0.13]} />
                    <meshBasicMaterial color="#ffffdd" />
                </mesh>
            ))}
            {/* Tail lights */}
            {[0.28, -0.28].map((z, i) => (
                <mesh key={i} position={[-0.79, 0.18, z]}>
                    <boxGeometry args={[0.03, 0.07, 0.1]} />
                    <meshBasicMaterial color="#cc2211" />
                </mesh>
            ))}
            {/* Wheels — all 4 */}
            {[
                [0.55, 0.38], [0.55, -0.38],
                [-0.55, 0.38], [-0.55, -0.38]
            ].map(([x, z], i) => (
                <group key={i} position={[x, 0.14, z]}>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <cylinderGeometry args={[0.155, 0.155, 0.1, 14]} />
                        <meshStandardMaterial color="#111111" metalness={0.1} roughness={0.9} />
                    </mesh>
                    {/* Rim */}
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <cylinderGeometry args={[0.09, 0.09, 0.12, 8]} />
                        <meshStandardMaterial color="#aaaaaa" metalness={0.7} roughness={0.3} />
                    </mesh>
                </group>
            ))}
        </group>
    )
}

// ─── Truck ────────────────────────────────────────────────────────────────────
function Truck({ startX, lane = 0 }) {
    const ref = useRef()
    const speed = 0.028
    useFrame(() => {
        if (!ref.current) return
        ref.current.position.x += speed
        if (ref.current.position.x > 28) ref.current.position.x = -28
    })
    return (
        <group ref={ref} position={[startX, -3.99, -3 + lane]}>
            {/* Cab */}
            <mesh position={[1.1, 0.46, 0]} castShadow>
                <boxGeometry args={[0.82, 0.72, 0.76]} />
                <meshStandardMaterial color="#2a3a28" metalness={0.5} roughness={0.4} />
            </mesh>
            {/* Cab windshield */}
            <mesh position={[1.48, 0.5, 0]}>
                <boxGeometry args={[0.09, 0.38, 0.66]} />
                <meshStandardMaterial color="#aaccee" transparent opacity={0.25} metalness={0.2} roughness={0.05} />
            </mesh>
            {/* Cargo */}
            <mesh position={[-0.6, 0.55, 0]} castShadow>
                <boxGeometry args={[2.2, 0.7, 0.74]} />
                <meshStandardMaterial color="#3a4a38" metalness={0.35} roughness={0.5} />
            </mesh>
            {/* Cargo stripe */}
            <mesh position={[-0.6, 0.88, 0]}>
                <boxGeometry args={[2.18, 0.04, 0.76]} />
                <meshStandardMaterial color="#ffcc00" transparent opacity={0.7} />
            </mesh>
            {/* Wheels (6) */}
            {[
                [1.3, 0.38], [1.3, -0.38],
                [-0.2, 0.38], [-0.2, -0.38],
                [-1.2, 0.38], [-1.2, -0.38],
            ].map(([x, z], i) => (
                <group key={i} position={[x, 0.17, z]}>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <cylinderGeometry args={[0.18, 0.18, 0.1, 12]} />
                        <meshStandardMaterial color="#111111" metalness={0.1} roughness={0.9} />
                    </mesh>
                </group>
            ))}
            {/* Headlights */}
            {[0.33, -0.33].map((z, i) => (
                <mesh key={i} position={[1.52, 0.48, z]}>
                    <boxGeometry args={[0.03, 0.09, 0.14]} />
                    <meshBasicMaterial color="#ffffdd" />
                </mesh>
            ))}
        </group>
    )
}

// ─── Motorcycle ───────────────────────────────────────────────────────────────
function Motorcycle({ startX, lane = 0 }) {
    const ref = useRef()
    useFrame(({ clock }) => {
        if (!ref.current) return
        ref.current.position.x += 0.09
        if (ref.current.position.x > 26) ref.current.position.x = -26
        ref.current.rotation.z = Math.sin(clock.elapsedTime * 2 + startX) * 0.02
    })
    return (
        <group ref={ref} position={[startX, -4.08, -3 + lane]}>
            {/* Body */}
            <mesh position={[0, 0.3, 0]} castShadow>
                <boxGeometry args={[0.9, 0.2, 0.21]} />
                <meshStandardMaterial color="#cc2244" metalness={0.7} roughness={0.3} />
            </mesh>
            {/* Tank */}
            <mesh position={[0.1, 0.42, 0]}>
                <boxGeometry args={[0.35, 0.16, 0.2]} />
                <meshStandardMaterial color="#aa1133" metalness={0.7} roughness={0.3} />
            </mesh>
            {/* Rider */}
            <mesh position={[-0.05, 0.55, 0]}>
                <boxGeometry args={[0.3, 0.28, 0.19]} />
                <meshStandardMaterial color="#222222" metalness={0.2} roughness={0.6} />
            </mesh>
            {/* Helmet */}
            <mesh position={[-0.05, 0.75, 0]}>
                <sphereGeometry args={[0.12, 12, 10]} />
                <meshStandardMaterial color="#1a1a2a" metalness={0.6} roughness={0.3} />
            </mesh>
            {/* Front wheel */}
            <mesh position={[0.42, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.18, 0.18, 0.09, 14]} />
                <meshStandardMaterial color="#111111" metalness={0.1} roughness={0.9} />
            </mesh>
            {/* Rear wheel */}
            <mesh position={[-0.42, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.18, 0.18, 0.09, 14]} />
                <meshStandardMaterial color="#111111" metalness={0.1} roughness={0.9} />
            </mesh>
            {/* Front fork */}
            <mesh position={[0.28, 0.25, 0]} rotation={[0, 0, -0.2]}>
                <boxGeometry args={[0.04, 0.34, 0.04]} />
                <meshStandardMaterial color="#888" metalness={0.8} roughness={0.3} />
            </mesh>
        </group>
    )
}

// ─── Vehicles (replaces old Cars) ─────────────────────────────────────────────
function Vehicles() {
    const scene = useSceneStore(s => s.currentScene)
    if (scene !== 'vibration' && scene !== 'battery') return null
    return (
        <>
            {/* Lane 1 – left to right */}
            <RealisticCar color={0xcc2222} startX={-22} speed={0.058} lane={-0.7} flip={1} />
            <RealisticCar color={0x2244cc} startX={-8} speed={0.042} lane={-0.7} flip={1} />
            <RealisticCar color={0xccaa11} startX={6} speed={0.07} lane={-0.7} flip={1} />
            {/* Lane 2 – left to right */}
            <Truck startX={-15} lane={0.7} />
            <RealisticCar color={0x228833} startX={12} speed={0.05} lane={0.7} flip={1} />
            {/* Oncoming – right to left */}
            <RealisticCar color={0x884488} startX={20} speed={0.055} lane={-0.7} flip={-1} />
            <RealisticCar color={0x226688} startX={4} speed={0.038} lane={-0.7} flip={-1} />
            {/* Motorcycle weaving */}
            <Motorcycle startX={-3} lane={0.1} />
        </>
    )
}

// ─── Engineering Diagram Labels ──────────────────────────────────────────────
// Architecture:
//   ZonePanel  — an Html element placed in EMPTY 3D space (left or right of pole)
//                containing a stacked column of numbered labels.
//   ConnectorLine — a thin 3D line from the zone side to the actual component.
// This guarantees non-overlapping labels and clean engineering-diagram arrows.

// ── 3D connector line from zone-anchor to component ──────────────────────────
function ConnectorLine({ from, to, color, active, delay = 0.5 }) {
    const matRef = useRef()

    const geo = useMemo(() => {
        return new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(...from), new THREE.Vector3(...to)
        ])
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [from[0], from[1], from[2], to[0], to[1], to[2]])

    useEffect(() => {
        if (!matRef.current) return
        if (active) {
            gsap.killTweensOf(matRef.current)
            gsap.fromTo(matRef.current, { opacity: 0 }, { opacity: 0.55, duration: 0.5, ease: 'power2.out', delay })
        } else {
            gsap.killTweensOf(matRef.current)
            gsap.to(matRef.current, { opacity: 0, duration: 0.22 })
        }
    }, [active])

    return (
        <line geometry={geo}>
            <lineBasicMaterial ref={matRef} color={color} transparent opacity={0} linewidth={1} />
        </line>
    )
}

// ── Label zone panel (Html) containing a column of labels ────────────────────
function ZonePanel({ position, distanceFactor = 14, labels, active, side = 'right' }) {
    const divRef = useRef()

    useEffect(() => {
        if (!divRef.current) return
        if (active) {
            gsap.killTweensOf(divRef.current)
            gsap.fromTo(divRef.current,
                { opacity: 0, x: side === 'right' ? 20 : -20 },
                { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out', delay: 0.65 }
            )
        } else {
            gsap.killTweensOf(divRef.current)
            gsap.to(divRef.current, { opacity: 0, x: side === 'right' ? 14 : -14, duration: 0.25, ease: 'power2.in' })
        }
    }, [active])

    // Compact glassmorphism label — smaller text, thin border
    const boxStyle = (color) => ({
        display: 'flex', alignItems: 'center', gap: '5px',
        background: 'rgba(4,14,10,0.42)',
        border: `1px solid ${color}28`,
        borderLeft: side === 'right' ? `1.5px solid ${color}bb` : `1px solid ${color}28`,
        borderRight: side === 'left' ? `1.5px solid ${color}bb` : `1px solid ${color}28`,
        borderRadius: '5px', padding: '3px 7px',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        fontFamily: 'Space Grotesk, sans-serif', fontSize: '9.5px', fontWeight: 500,
        color, letterSpacing: '0.3px',
        textShadow: `0 0 6px ${color}44`,
        boxShadow: `0 1px 10px ${color}18, inset 0 1px 0 rgba(255,255,255,0.03)`,
        whiteSpace: 'nowrap',
    })

    return (
        <Html position={position} distanceFactor={distanceFactor} zIndexRange={[10, 20]}>
            <div ref={divRef} style={{
                opacity: 0, display: 'flex', flexDirection: 'column', gap: '5px',
                pointerEvents: 'none', userSelect: 'none',
                alignItems: side === 'right' ? 'flex-start' : 'flex-end',
            }}>
                {labels.map(({ text, color, num }, i) => (
                    <div key={i} style={{ ...boxStyle(color), transitionDelay: `${i * 0.08}s` }}>
                        <span style={{ color: color + '77', fontSize: '9px', fontWeight: 700, fontFamily: 'monospace' }}>{num}</span>
                        <span>{text}</span>
                    </div>
                ))}
            </div>
        </Html>
    )
}

// -- SolarAnnotation: reference-style dashed line + arrowhead + clean rect label
// Layout (right): [anchor dot] ──── dashed line ────► [Label Box]
// Layout (left):  [Label Box] ◄──── dashed line ──── [anchor dot]
function SolarAnnotation({ pos, label, side, active, delay, lineLen = 280, color = '#DAA520', df = 8 }) {
    const wrapRef = useRef()
    const vw = useWindowWidth()

    useEffect(() => {
        if (!wrapRef.current) return
        if (active) {
            gsap.killTweensOf(wrapRef.current)
            gsap.fromTo(wrapRef.current,
                { opacity: 0, x: side === 'right' ? -10 : 10 },
                { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out', delay }
            )
        } else {
            gsap.killTweensOf(wrapRef.current)
            gsap.to(wrapRef.current, { opacity: 0, duration: 0.18 })
        }
    }, [active, delay])

    if (vw < 768) return null

    const LINE = vw < 1100 ? Math.round(lineLen * 0.72) : lineLen
    const isR = side === 'right'
    // Arrow polygon: points toward label (right = pointing right at label end, left = pointing left)
    const arrowR = `${LINE - 1},10 ${LINE - 9},5 ${LINE - 9},15`   // right-pointing ▶ at line end
    const arrowL = `1,10 9,5 9,15`                                   // left-pointing ◀ at line start

    return (
        <Html position={pos} distanceFactor={df} zIndexRange={[15, 25]}>
            <div style={{ position: 'relative', pointerEvents: 'none', userSelect: 'none' }}>
                <div ref={wrapRef} style={{
                    opacity: 0, pointerEvents: 'none', userSelect: 'none',
                    display: 'flex', alignItems: 'center',
                    flexDirection: isR ? 'row' : 'row-reverse',
                    position: 'absolute',
                    left: isR ? 0 : undefined,
                    right: isR ? undefined : 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    whiteSpace: 'nowrap',
                    gap: 0,
                }}>
                    {/* ── Anchor dot at component ── */}
                    <div style={{
                        flexShrink: 0,
                        width: 7, height: 7, borderRadius: '50%',
                        background: color,
                        boxShadow: `0 0 6px ${color}cc, 0 0 14px ${color}66`,
                        zIndex: 2,
                        marginRight: isR ? 0 : undefined,
                        marginLeft: isR ? undefined : 0,
                    }} />

                    {/* ── Dashed SVG line with arrowhead ── */}
                    <svg
                        width={LINE} height={20}
                        style={{ flexShrink: 0, display: 'block', overflow: 'visible' }}
                    >
                        {/* Dashed stroke */}
                        <line
                            x1={isR ? 0 : 10} y1={10}
                            x2={isR ? LINE - 10 : LINE} y2={10}
                            stroke={color} strokeWidth="1.3" strokeOpacity="0.85"
                            strokeDasharray="5,4"
                        />
                        {/* Solid arrowhead polygon at label end */}
                        <polygon
                            points={isR ? arrowR : arrowL}
                            fill={color} opacity="0.9"
                        />
                    </svg>

                    <div style={{
                        flexShrink: 0,
                        background: 'rgba(0, 0, 0, 0.86)',
                        border: `1.5px solid ${color}`,
                        borderRadius: '4px',
                        padding: '6px 14px',
                        backdropFilter: 'blur(18px)',
                        WebkitBackdropFilter: 'blur(18px)',
                        boxShadow: `0 0 14px ${color}30, 0 2px 10px rgba(0,0,0,0.7)`,
                    }}>
                        <span style={{
                            fontFamily: 'Space Grotesk, sans-serif',
                            fontSize: '14px',
                            fontWeight: 700,
                            color: '#ffffff',
                            whiteSpace: 'nowrap',
                            letterSpacing: '0.04em',
                        }}>{label}</span>
                    </div>
                </div>
            </div>
        </Html>
    )
}




// -- Master diagram overlay -- all scenes -----------------------------------
function DiagramOverlay() {
    const scene = useSceneStore(s => s.currentScene)
    const prog = useSceneStore(s => s.sceneProgress)
    const vw = useWindowWidth()

    // Hide ALL annotations on very small viewports to prevent overflow
    if (vw < 500) return null

    // Only show solar labels once we've scrolled slightly past the hero overlap zone
    const solar = scene === 'solar' && prog > 0.05
    const wind = scene === 'wind'
    const vib = scene === 'vibration'
    const batt = scene === 'battery'
    const night = scene === 'night'

    return (
        <>
            {/* ═══════ SOLAR SCENE ═══════ */}
            <SolarAnnotation pos={[0.75, 4.65, 0.3]}  label="Solar Panel"       side="right" lineLen={340} color="#DAA520" active={solar} delay={0.7} />
            <SolarAnnotation pos={[1.0,  4.10, 0.52]}  label="Cell Grid · 22%"  side="right" lineLen={290} color="#DAA520" active={solar} delay={0.95} />
            <SolarAnnotation pos={[0.06, 3.76, 0.18]}  label="Tilt Bracket"      side="right" lineLen={250} color="#DAA520" active={solar} delay={1.2} />
            <SolarAnnotation pos={[-0.58, 4.08, 0.22]} label="Pole Mounting Arm" side="left"  lineLen={370} color="#DAA520" active={solar} delay={1.4} />
            <SolarAnnotation pos={[0.0,  3.02, 0.10]}  label="DC Output Line"   side="left"  lineLen={350} color="#DAA520" active={solar} delay={1.6} />

            {/* ═══════ WIND SCENE ═══════ */}
            <SolarAnnotation pos={[0.44, 6.10, 0.44]}  label="VAWT Turbine"      side="right" lineLen={340} color="#00d4ff" active={wind} delay={0.7} />
            <SolarAnnotation pos={[0.44, 5.52, 0.44]}  label="Helical Blades"    side="right" lineLen={295} color="#00d4ff" active={wind} delay={0.95} />
            <SolarAnnotation pos={[0.0,  5.15, 0.44]}  label="360° Wind Capture" side="right" lineLen={248} color="#00d4ff" active={wind} delay={1.2} />
            <SolarAnnotation pos={[0.0,  5.18, 0.0]}   label="Generator Hub"    side="left"  lineLen={365} color="#00aacc" active={wind} delay={1.4} />
            <SolarAnnotation pos={[0.0,  4.55, 0.0]}   label="Drive Shaft"      side="left"  lineLen={345} color="#00aacc" active={wind} delay={1.6} />

            {/* ═══════ VIBRATION SCENE ═══════ */}
            <SolarAnnotation pos={[0.58, -2.90, 0.0]}   label="Vibration Housing"     side="right" lineLen={340} color="#ff6b35" active={vib} delay={0.7} />
            <SolarAnnotation pos={[0.36, -3.42, 0.36]}  label="Piezoelectric Crystals" side="right" lineLen={295} color="#ffaa00" active={vib} delay={0.95} />
            <SolarAnnotation pos={[0.0,  -4.12, 0.0]}   label="Road Vibration Input"  side="right" lineLen={248} color="#ff6b35" active={vib} delay={1.2} />
            <SolarAnnotation pos={[0.0,  -3.02, 0.0]}   label="Spring Mechanism"      side="left"  lineLen={380} color="#ff8844" active={vib} delay={1.4} />
            <SolarAnnotation pos={[-0.36,-3.82, 0.36]}  label="Energy Collector"       side="left"  lineLen={360} color="#ff8844" active={vib} delay={1.6} />

            {/* ═══════ BATTERY SCENE ═══════ */}
            <SolarAnnotation pos={[-0.26,-0.52, 0.14]}  label="LFP Battery Bank"    side="right" lineLen={320} color="#00ff88" active={batt} delay={0.7} />
            <SolarAnnotation pos={[0.28,  0.60, 0.10]}  label="Charge Controller"   side="right" lineLen={280} color="#a78bfa" active={batt} delay={0.95} />
            <SolarAnnotation pos={[0.0,   2.05, 0.10]}  label="Central Control Unit" side="left"  lineLen={365} color="#a78bfa" active={batt} delay={1.2} />
            <SolarAnnotation pos={[0.12,  0.18, 0.16]}  label="Internal Wiring"     side="left"  lineLen={345} color="#00cc66" active={batt} delay={1.4} />

            {/* ═══════ NIGHT SCENE ═══════ — df=13 compensates for farther camera (z=13 vs z=9 for other scenes) */}
            <SolarAnnotation pos={[2.3,  4.65, 0.22]}  label="LED Streetlight"      side="right" lineLen={335} color="#ffe066" active={night} delay={0.7}  df={13} />
            <SolarAnnotation pos={[2.3,  3.85, 0.22]}  label="100 lm/W Efficiency"  side="right" lineLen={285} color="#ffe066" active={night} delay={0.95} df={13} />
            <SolarAnnotation pos={[2.3,  3.05, 0.0]}   label="Auto-ON · LDR Sensor" side="right" lineLen={240} color="#ffe066" active={night} delay={1.2}  df={13} />
            <SolarAnnotation pos={[1.2,  4.42, 0.0]}   label="LED Arm"               side="left"  lineLen={400} color="#cccc66" active={night} delay={1.4}  df={13} />
            <SolarAnnotation pos={[0.5,  2.75, 0.0]}   label="Ground Illumination"   side="left"  lineLen={380} color="#cccc66" active={night} delay={1.6}  df={13} />
        </>
    )
}

// ─── (Legacy stub kept so no imports break) ──────────────────────────────────
function CalloutLabel({ position, text, side = 'right', active, color = '#00ff88', delay = 0 }) {
    const divRef = useRef()
    const animatedIn = useRef(false)   // true once label has faded in

    useEffect(() => {
        if (!divRef.current) return
        if (active && !animatedIn.current) {
            // ── Animate IN (one-time, stays at opacity 1 until scene changes) ──
            gsap.killTweensOf(divRef.current)
            gsap.fromTo(divRef.current,
                { opacity: 0, x: side === 'right' ? -12 : 12, scale: 0.85 },
                { opacity: 1, x: 0, scale: 1, duration: 0.55, ease: 'power3.out', delay }
            )
            animatedIn.current = true
        } else if (!active && animatedIn.current) {
            // ── Animate OUT only when section truly leaves ──
            gsap.killTweensOf(divRef.current)
            gsap.to(divRef.current, { opacity: 0, x: side === 'right' ? -8 : 8, scale: 0.82, duration: 0.22, ease: 'power2.in' })
            animatedIn.current = false
        }
    }, [active])  // intentionally omit delay/side — only react to scene changes

    const arrowChar = side === 'right' ? '◀' : '▶'

    return (
        <Html position={position} distanceFactor={16} zIndexRange={[10, 20]}>
            <div ref={divRef} style={{
                opacity: 0, transform: 'scale(0.85)',
                display: 'flex', alignItems: 'center', gap: '5px',
                pointerEvents: 'none', userSelect: 'none', whiteSpace: 'nowrap',
                transformOrigin: side === 'right' ? 'left center' : 'right center',
            }}>
                {side === 'left' && (
                    <div style={{
                        background: `rgba(4,12,9,0.92)`, border: `1px solid ${color}55`,
                        borderRadius: '5px', padding: '3px 8px', backdropFilter: 'blur(10px)',
                        fontFamily: 'Space Grotesk, sans-serif', fontSize: '11px', fontWeight: 600,
                        color: color, letterSpacing: '0.4px',
                        textShadow: `0 0 8px ${color}88`,
                        boxShadow: `0 0 12px ${color}22`,
                    }}>{text}</div>
                )}
                <span style={{ color, fontSize: '9px', textShadow: `0 0 6px ${color}` }}>{arrowChar}</span>
                {side === 'right' && (
                    <div style={{
                        background: `rgba(4,12,9,0.92)`, border: `1px solid ${color}55`,
                        borderRadius: '5px', padding: '3px 8px', backdropFilter: 'blur(10px)',
                        fontFamily: 'Space Grotesk, sans-serif', fontSize: '11px', fontWeight: 600,
                        color: color, letterSpacing: '0.4px',
                        textShadow: `0 0 8px ${color}88`,
                        boxShadow: `0 0 12px ${color}22`,
                    }}>{text}</div>
                )}
            </div>
        </Html>
    )
}

// ─── Component Labels per scene ───────────────────────────────────────────────
// active = scene match only (no prog dependency).
// Delays (in seconds) stagger the label appearance after the section animates in.
function ComponentLabels() {
    const scene = useSceneStore(s => s.currentScene)

    const solar = scene === 'solar'
    const wind = scene === 'wind'
    const vib = scene === 'vibration'
    const batt = scene === 'battery'
    const night = scene === 'night'

    return (
        <>
            {/* ── Solar Labels ── */}
            <CalloutLabel position={[0.75, 4.1, 0.55]} text="☀️ Solar Panel" side="right" active={solar} color="#FFD700" delay={0.8} />
            <CalloutLabel position={[0.2, 3.9, 0.5]} text="Tilt Bracket" side="right" active={solar} color="#FFD700" delay={1.0} />
            <CalloutLabel position={[-0.3, 4.0, 0.5]} text="Mounting Arm" side="left" active={solar} color="#FFD700" delay={1.2} />
            <CalloutLabel position={[0.7, 4.8, 0.5]} text="Cell Grid · 22% eff." side="right" active={solar} color="#FFD700" delay={1.4} />

            {/* ── Wind Labels ── */}
            <CalloutLabel position={[0.55, 5.8, 0.5]} text="🌀 VAWT Turbine" side="right" active={wind} color="#00d4ff" delay={0.8} />
            <CalloutLabel position={[-0.6, 5.15, 0.5]} text="Generator Hub" side="left" active={wind} color="#00d4ff" delay={1.0} />
            <CalloutLabel position={[0.2, 4.5, 0.5]} text="Drive Shaft" side="right" active={wind} color="#00d4ff" delay={1.2} />
            <CalloutLabel position={[-0.5, 6.3, 0.5]} text="360° Wind Capture" side="left" active={wind} color="#00d4ff" delay={1.4} />

            {/* ── Vibration Labels ── */}
            <CalloutLabel position={[0.75, -4.25, 0]} text="Vibration Housing" side="right" active={vib} color="#ff6b35" delay={0.8} />
            <CalloutLabel position={[-0.7, -4.0, 0]} text="Spring Mechanism" side="left" active={vib} color="#ff6b35" delay={1.0} />
            <CalloutLabel position={[0.55, -4.45, 0]} text="Piezoelectric Crystals" side="right" active={vib} color="#ffaa00" delay={1.2} />
            <CalloutLabel position={[-0.5, -4.55, 0]} text="Road Vibration Input" side="left" active={vib} color="#ff6b35" delay={1.4} />

            {/* ── Battery / Storage Labels ── */}
            <CalloutLabel position={[-0.5, -0.5, 0.18]} text="🔋 LFP Battery Bank" side="left" active={batt} color="#00ff88" delay={0.8} />
            <CalloutLabel position={[0.55, 0.58, 0.1]} text="Charge Controller" side="right" active={batt} color="#a78bfa" delay={1.0} />
            <CalloutLabel position={[-0.5, 1.8, 0.18]} text="Central Control Unit" side="left" active={batt} color="#a78bfa" delay={1.2} />
            <CalloutLabel position={[0.3, -1.5, 0.18]} text="Internal Wiring" side="right" active={batt} color="#00ff88" delay={1.4} />

            {/* ── Night / LED Labels ── */}
            <CalloutLabel position={[2.5, 4.35, 0.25]} text="💡 LED Streetlight" side="right" active={night} color="#ffffcc" delay={0.8} />
            <CalloutLabel position={[2.3, 4.55, 0.25]} text="100 lm/W Efficiency" side="right" active={night} color="#ffffcc" delay={1.1} />
            <CalloutLabel position={[0.5, 4.35, 0.25]} text="LED Arm" side="left" active={night} color="#ffffcc" delay={1.3} />
        </>
    )
}

// ─── Energy Particle Stream ───────────────────────────────────────────────────
function ParticleStream({ pathPoints, color, active, speed = 0.007 }) {
    const COUNT = 28
    const ptRef = useRef()
    const offsets = useRef(Array.from({ length: COUNT }, (_, i) => i / COUNT))
    const positions = useRef(new Float32Array(COUNT * 3))
    const path = useMemo(() => new THREE.CatmullRomCurve3(pathPoints), [])

    useFrame(() => {
        if (!ptRef.current) return
        if (!active) { ptRef.current.material.opacity *= 0.9; return }
        offsets.current = offsets.current.map(o => (o + speed) % 1)
        offsets.current.forEach((o, i) => {
            const pt = path.getPoint(o)
            positions.current[i * 3] = pt.x
            positions.current[i * 3 + 1] = pt.y
            positions.current[i * 3 + 2] = pt.z
        })
        ptRef.current.geometry.attributes.position.needsUpdate = true
        ptRef.current.material.opacity = Math.min(ptRef.current.material.opacity + 0.08, 0.9)
    })

    return (
        <points ref={ptRef} frustumCulled={false}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={COUNT} array={positions.current} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial color={color} size={0.1} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
        </points>
    )
}

function EnergyFlows() {
    const scene = useSceneStore(s => s.currentScene)
    const batt = new THREE.Vector3(-0.26, -0.5, 0)
    return (
        <>
            <ParticleStream pathPoints={[new THREE.Vector3(0.75, 4.0, 0), new THREE.Vector3(0.4, 2.5, 0), new THREE.Vector3(0, 1, 0), batt.clone()]} color={0xFFD700} active={scene === 'solar' || scene === 'battery'} speed={0.007} />
            <ParticleStream pathPoints={[new THREE.Vector3(0, 5.15, 0), new THREE.Vector3(-0.1, 3.5, 0), new THREE.Vector3(-0.15, 1, 0), batt.clone()]} color={0x00d4ff} active={scene === 'wind' || scene === 'battery'} speed={0.008} />
            <ParticleStream pathPoints={[new THREE.Vector3(0, -4.25, 0), new THREE.Vector3(-0.1, -2.5, 0), new THREE.Vector3(-0.2, -0.5, 0), batt.clone()]} color={0xff6b35} active={scene === 'vibration' || scene === 'battery'} speed={0.006} />
            <ParticleStream pathPoints={[batt.clone(), new THREE.Vector3(0, 2, 0), new THREE.Vector3(1.2, 3.8, 0), new THREE.Vector3(2.3, 4.35, 0)]} color={0xffffcc} active={scene === 'night'} speed={0.010} />
        </>
    )
}

// ─── Night Stars ─────────────────────────────────────────────────────────────
function NightStars() {
    const matRef = useRef()
    const scene = useSceneStore(s => s.currentScene)
    const prog = useSceneStore(s => s.sceneProgress)
    useFrame(() => { if (matRef.current) matRef.current.opacity = scene === 'night' ? Math.min(prog * 2, 0.9) : 0 })
    const pos = useMemo(() => {
        const p = new Float32Array(1200 * 3)
        for (let i = 0; i < 1200; i++) {
            p[i * 3] = (Math.random() - 0.5) * 180
            p[i * 3 + 1] = Math.random() * 80 - 10
            p[i * 3 + 2] = (Math.random() - 0.5) * 140 - 20
        }
        return p
    }, [])
    return (
        <points>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={1200} array={pos} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial ref={matRef} color="#ffffff" size={0.13} transparent opacity={0} />
        </points>
    )
}

// ─── Lighting ─────────────────────────────────────────────────────────────────
function SceneLighting() {
    const ambRef = useRef(), sunRef = useRef(), moonRef = useRef()
    const scene = useSceneStore(s => s.currentScene)
    const prog = useSceneStore(s => s.sceneProgress)
    useFrame(() => {
        const nightT = scene === 'night' ? prog : 0
        const solarT = scene === 'solar' ? Math.min(prog * 1.5, 1) : 0

        // Ambient: warm green normally, dark blue at night
        if (ambRef.current) {
            ambRef.current.intensity = 1.6 + solarT * 0.8 - nightT * 1.3
            ambRef.current.color.setHex(nightT > 0.5 ? 0x0a1020 : solarT > 0.3 ? 0x3a3318 : 0x223311)
        }

        // Sun directional light tracks visual sunrise arc
        if (sunRef.current) {
            const sunY = -3 + solarT * 16   // matches Sun component arc
            const sunX = 9 - solarT * 2
            sunRef.current.position.set(sunX, Math.max(0.5, sunY), 8)
            // Color: deep orange at horizon → warm white at noon
            const orange = Math.max(0, 1 - solarT * 1.6)
            sunRef.current.color.setRGB(1, 0.62 + solarT * 0.38, orange * 0.28)
            sunRef.current.intensity = solarT > 0
                ? 0.8 + solarT * 2.8
                : (2.5 - nightT * 2.3)
        }

        // Moon fill for night scene
        if (moonRef.current) moonRef.current.intensity = nightT * 1.8
    })
    return (
        <>
            <ambientLight ref={ambRef} color="#223311" intensity={1.6} />
            <directionalLight ref={sunRef} position={[8.2, 10, 3]} intensity={2.5} color="#ff9944" castShadow shadow-mapSize={[1024, 1024]} />
            <pointLight ref={moonRef} position={[-8, 10, -12]} intensity={0} color="#aabbdd" distance={60} decay={1.2} />
            <pointLight position={[-4, 5, 5]} intensity={0.8} color="#004488" />
        </>
    )
}

// ─── Sun — fixed top-right with god rays onto solar panel ────────────────────
function Sun() {
    const bodyRef = useRef()
    const haloRef = useRef()
    const outerGlowRef = useRef()
    const rayRefs = useRef([])
    const scene = useSceneStore(s => s.currentScene)
    const prog = useSceneStore(s => s.sceneProgress)

    // Fixed sun position: top-right corner of the view
    // Camera in solar mode: pos=[3.5,5.5,9] looking at [0.7,4.8,0]
    const SX = 8.2, SY = 10.0, SZ = -1.5

    // Precompute each god-ray plane position + rotation
    // Rays fan from sun toward / past the solar panel at ~[0.75, 4.0, 0.3]
    const rayData = useMemo(() => {
        const sunV = new THREE.Vector3(SX, SY, SZ)
        const panelV = new THREE.Vector3(0.75, 4.0, 0.3)
        const mainDir = new THREE.Vector3().subVectors(panelV, sunV).normalize()
        const totalDist = sunV.distanceTo(panelV)

        return Array.from({ length: 9 }, (_, i) => {
            // Spread angle: centre ray perfectly on-target, side rays ±32 deg
            const spreadAngle = (i - 4) * 0.11   // radians
            const cosA = Math.cos(spreadAngle), sinA = Math.sin(spreadAngle)
            // Rotate mainDir around Z axis for the fan spread
            const rDir = new THREE.Vector3(
                mainDir.x * cosA - mainDir.y * sinA,
                mainDir.x * sinA + mainDir.y * cosA,
                mainDir.z
            ).normalize()

            // Thinner toward edges of fan, wider at centre
            const distFromCentre = Math.abs(i - 4)
            // Ray length: stop just above the solar panel — never overshoot below it
            const rayLen = totalDist * (0.78 + distFromCentre * 0.012)
            // Place plane centre at midpoint along the ray
            const mx = SX + rDir.x * rayLen * 0.5
            const my = SY + rDir.y * rayLen * 0.5
            const mz = SZ + rDir.z * rayLen * 0.5

            // Rotation: rotate plane so its Y axis aligns with rDir (plane starts in XY)
            const rotZ = -Math.atan2(rDir.x, rDir.y)

            const width = Math.max(0.06, 0.30 - distFromCentre * 0.03)
            const baseOp = Math.max(0.07, 0.26 - distFromCentre * 0.022)
            const phase = i * 0.65   // stagger phase for animation

            return { pos: [mx, my, mz], rotZ, len: rayLen, width, baseOp, phase }
        })
    }, [])

    useFrame(({ clock }) => {
        const t = scene === 'solar' ? Math.min(prog * 1.6, 1) : 0
        const fade = Math.min(t * 2.8, 1)
        const shimmer = 1 + Math.sin(clock.elapsedTime * 1.1) * 0.07

        if (bodyRef.current) {
            bodyRef.current.material.opacity = fade * 0.98
            const pulse = 1 + Math.sin(clock.elapsedTime * 1.6) * 0.011
            bodyRef.current.scale.setScalar(pulse)
        }
        if (haloRef.current) haloRef.current.material.opacity = fade * 0.65
        if (outerGlowRef.current) outerGlowRef.current.material.opacity = fade * 0.28

        // Animated wave-sweep: each ray pulsed with a staggered phase
        // Creates a rolling brightness wave across the fan
        rayRefs.current.forEach((r, i) => {
            if (!r || !rayData[i]) return
            const { baseOp, phase, rotZ } = rayData[i]
            // Slow cascade + fast shimmer layered together
            const cascade = 0.45 + 0.55 * Math.abs(Math.sin(clock.elapsedTime * 0.9 + phase))
            const shimmer = 1 + Math.sin(clock.elapsedTime * 3.5 + phase * 1.2) * 0.12
            r.material.opacity = fade * baseOp * cascade * shimmer
            // Gentle sweep: rays fan slightly left-right over time
            const sweep = Math.sin(clock.elapsedTime * 0.35) * 0.022
            r.rotation.z = rotZ + sweep * (i - 4) * 0.18
        })
    })

    return (
        <>
            {/* Sun body — dark yellow */}
            <mesh ref={bodyRef} position={[SX, SY, SZ]}>
                <sphereGeometry args={[0.48, 28, 28]} />
                <meshBasicMaterial color="#FFD700" transparent opacity={0} />
            </mesh>

            {/* Tight inner glow disc - warm dark yellow */}
            <mesh ref={haloRef} position={[SX, SY, SZ]}>
                <circleGeometry args={[1.1, 40]} />
                <meshBasicMaterial color="#DAA520" transparent opacity={0}
                    blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>

            {/* Outer diffuse bloom circle - deep goldenrod */}
            <mesh ref={outerGlowRef} position={[SX, SY, SZ]}>
                <circleGeometry args={[2.2, 40]} />
                <meshBasicMaterial color="#B8860B" transparent opacity={0}
                    blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>

            {/* God rays — tapered plane meshes from sun toward solar panel */}
            {rayData.map((ray, i) => (
                <mesh key={i}
                    ref={el => rayRefs.current[i] = el}
                    position={ray.pos}
                    rotation={[0, 0, ray.rotZ]}
                >
                    <planeGeometry args={[ray.width, ray.len]} />
                    <meshBasicMaterial
                        color="#C8A200"
                        transparent opacity={0}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            ))}
        </>
    )
}

// Moon removed per user request

// ─── Wind Streaks — 30 streaks across full turbine zone ───────────────────────
function WindStreaks() {
    const scene = useSceneStore(s => s.currentScene)
    const windSpd = useSceneStore(s => s.windSpeed)
    const streaksRef = useRef([])
    // More streaks, wider spread covering whole visible area around turbine
    const initData = useMemo(() => Array.from({ length: 30 }, (_, i) => ({
        x: -6 + Math.random() * 5,
        y: 3.5 + Math.random() * 4.5,   // covers mid-pole to above turbine
        z: -2.5 + Math.random() * 5,
        spd: 0.055 + Math.random() * 0.13,
        len: 1.0 + Math.random() * 2.8,
        thin: Math.random() > 0.5,       // mix of thick and thin
    })), [])
    useFrame(() => {
        const active = scene === 'wind' || scene === 'battery'
        streaksRef.current.forEach((mesh, i) => {
            if (!mesh) return
            const maxOp = initData[i].thin ? 0.45 : 0.7
            const target = active ? Math.min(windSpd / 3, 1) * maxOp : 0
            mesh.material.opacity += (target - mesh.material.opacity) * 0.07
            if (active) {
                mesh.position.x += initData[i].spd * (0.6 + windSpd * 0.55)
                if (mesh.position.x > 6) mesh.position.x = -6
            }
        })
    })
    // Memoize geometries — creating BufferGeometry in JSX each render leaks GPU memory
    const geos = useMemo(() =>
        initData.map(d =>
            new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(0, 0, 0),
                new THREE.Vector3(d.len, 0, 0)
            ])
        )
        , [initData])

    return (
        <>
            {initData.map((d, i) => {
                // Alternate between cyan and soft white for depth
                const col = i % 3 === 0 ? '#aaeeff' : i % 3 === 1 ? '#00ccff' : '#66ddff'
                return (
                    <line key={i} ref={el => streaksRef.current[i] = el} geometry={geos[i]} position={[d.x, d.y, d.z]}>
                        <lineBasicMaterial color={col} transparent opacity={0} />
                    </line>
                )
            })}
        </>
    )
}

// ─── Streetlight Model ────────────────────────────────────────────────────────
function StreetlightModel() {
    const groupRef = useRef()
    useFrame(({ clock }) => { if (groupRef.current) groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.2) * 0.018 })
    return (
        <group ref={groupRef}>
            <mesh castShadow><cylinderGeometry args={[0.1, 0.19, 9.0, 18]} /><meshStandardMaterial color="#1e3d2a" metalness={0.75} roughness={0.3} /></mesh>
            <mesh position={[0.01, 0, 0.1]}><cylinderGeometry args={[0.014, 0.014, 8.6, 8]} /><meshStandardMaterial color="#112a19" metalness={0.65} roughness={0.45} /></mesh>
            <mesh position={[0, -4.28, 0]} castShadow><cylinderGeometry args={[0.5, 0.58, 0.38, 18]} /><meshStandardMaterial color="#0d241a" metalness={0.7} roughness={0.35} /></mesh>
            <mesh position={[0.12, 0.2, 0]}><boxGeometry args={[0.01, 1.3, 0.3]} /><meshStandardMaterial color="#00ff88" transparent opacity={0.07} emissive="#00ff88" emissiveIntensity={0.1} /></mesh>
            <BatteryUnit />
            <ChargeController />
            <Turbine />
            <SolarPanel />
            <LEDStreetlight />
            <VibrationBase />
        </group>
    )
}

// ─── Background Color — sky tint per scene ───────────────────────────────────
function BackgroundColor() {
    const { gl } = useThree()
    const scene = useSceneStore(s => s.currentScene)
    const prog = useSceneStore(s => s.sceneProgress)
    useFrame(() => {
        const nightT = scene === 'night' ? prog : 0
        const solarT = scene === 'solar' ? Math.min(prog * 1.4, 1) : 0
        // Dark teal base → bright daylight sky blue during solar
        // Full solar: rgb(~0.26, ~0.45, ~0.70) — clear afternoon sky
        const r = 0.024 + solarT * 0.235 - nightT * 0.019
        const g = 0.047 + solarT * 0.400 - nightT * 0.040
        const b = 0.035 + solarT * 0.660 - nightT * 0.028
        gl.setClearColor(new THREE.Color(
            Math.max(0, r),
            Math.max(0, g),
            Math.max(0, Math.min(1, b))
        ))
    })
    return null
}

// ─── City Bokeh — distant warm city lights in the background ─────────────────
function CityBokeh() {
    const scene = useSceneStore(s => s.currentScene)
    const matRefs = useRef([])
    const lights = useMemo(() => Array.from({ length: 65 }, (_, i) => ({
        pos: [(Math.random() - 0.5) * 120, -0.8 + Math.random() * 5, -28 - Math.random() * 42],
        size: 0.07 + Math.random() * 0.26,
        color: ['#ffcc88','#ff9944','#ffff99','#aaccff','#88bbff','#ffffff','#ffbb66','#ddccff'][i % 8],
        phase: Math.random() * Math.PI * 2,
        spd: 0.3 + Math.random() * 0.7,
    })), [])
    useFrame(({ clock }) => {
        if (scene !== 'night') return
        matRefs.current.forEach((m, i) => {
            if (!m || !lights[i]) return
            m.opacity = 0.28 + Math.sin(clock.elapsedTime * lights[i].spd + lights[i].phase) * 0.10
        })
    })
    if (scene !== 'night') return null
    return (
        <>
            {lights.map((l, i) => (
                <mesh key={i} position={l.pos}>
                    <sphereGeometry args={[l.size, 6, 6]} />
                    <meshBasicMaterial
                        ref={el => matRefs.current[i] = el}
                        color={l.color} transparent opacity={0.35}
                        blending={THREE.AdditiveBlending} depthWrite={false}
                    />
                </mesh>
            ))}
        </>
    )
}

// ─── Night Atmosphere — subtle volumetric haze columns near LED ──────────────
function NightAtmosphere() {
    const scene = useSceneStore(s => s.currentScene)
    const ledOn = useSceneStore(s => s.ledOn)
    const refs = useRef([])
    const hazes = useMemo(() => [
        { pos: [2.3,  3.5, 0.0], r: 1.8, op: 0.06 },
        { pos: [2.3,  1.8, 0.3], r: 2.4, op: 0.04 },
        { pos: [2.3,  0.2, 0.0], r: 3.0, op: 0.035 },
        { pos: [2.3, -1.8, 0.2], r: 3.8, op: 0.025 },
    ], [])
    useFrame(({ clock }) => {
        const bi = (scene === 'night' && ledOn) ? 1 : 0
        refs.current.forEach((m, i) => {
            if (!m || !hazes[i]) return
            const pulse = 1 + Math.sin(clock.elapsedTime * 0.6 + i * 1.2) * 0.15
            m.material.opacity = bi * hazes[i].op * pulse
        })
    })
    if (scene !== 'night') return null
    return (
        <>
            {hazes.map((h, i) => (
                <mesh key={i} ref={el => refs.current[i] = el} position={h.pos}>
                    <sphereGeometry args={[h.r, 12, 12]} />
                    <meshBasicMaterial color="#fff0cc" transparent opacity={0}
                        blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} />
                </mesh>
            ))}
        </>
    )
}

// ─── Scene3D Canvas entry ─────────────────────────────────────────────────────
export default function Scene3D() {
    return (
        <Canvas shadows camera={{ fov: 52, near: 0.1, far: 300, position: [2, 2.5, 13] }}
            gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.5 }}
            style={{ background: '#040c09' }}>
            <Suspense fallback={null}>
                <BackgroundColor />
                <CameraController />
                <SceneLighting />
                <Sun />
                {/* Moon removed */}
                <Ground />
                <Road />
                <Vehicles />
                <NightStars />
                <WindStreaks />
                <CityBokeh />
                <StreetlightModel />
                <EnergyFlows />
                <DiagramOverlay />
                <EffectComposer>
                    <Bloom luminanceThreshold={0.10} luminanceSmoothing={0.08} intensity={2.2} mipmapBlur />
                </EffectComposer>
            </Suspense>
        </Canvas>
    )
}
