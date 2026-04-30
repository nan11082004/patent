import { useEffect, useRef } from 'react'
import { useSceneStore } from '../store/sceneStore'

// ─── Per-scene data matching the desktop 3D annotations ──────────────────────
const SCENE_INFO = {
    hero: {
        title: '⚡ Hybrid Renewable Street Pole',
        color: '#00ff88',
        tags: [
            { label: '3 Energy Sources', color: '#00ff88' },
            { label: '100% Self-Powered', color: '#00d4ff' },
            { label: '24/7 Operation', color: '#FFD700' },
            { label: '0 Grid Dependency', color: '#ff6b35' },
        ],
    },
    solar: {
        title: '☀️ Solar Energy Generation',
        color: '#DAA520',
        tags: [
            { label: 'Solar Panel', color: '#DAA520' },
            { label: 'Cell Grid · 22% Efficiency', color: '#DAA520' },
            { label: 'Tilt Bracket', color: '#DAA520' },
            { label: 'Pole Mounting Arm', color: '#c8a000' },
            { label: 'DC Output Line', color: '#c8a000' },
        ],
    },
    wind: {
        title: '🌀 Wind Energy Generation',
        color: '#00d4ff',
        tags: [
            { label: 'VAWT Turbine', color: '#00d4ff' },
            { label: 'Helical Blades', color: '#00d4ff' },
            { label: '360° Wind Capture', color: '#00d4ff' },
            { label: 'Generator Hub', color: '#00aacc' },
            { label: 'Drive Shaft', color: '#00aacc' },
        ],
    },
    vibration: {
        title: '📳 Vibration Energy Harvesting',
        color: '#ff6b35',
        tags: [
            { label: 'Vibration Housing', color: '#ff6b35' },
            { label: 'Piezoelectric Crystals', color: '#ffaa00' },
            { label: 'Road Vibration Input', color: '#ff6b35' },
            { label: 'Spring Mechanism', color: '#ff8844' },
            { label: 'Energy Collector', color: '#ff8844' },
        ],
    },
    battery: {
        title: '🔋 Energy Storage & Charging',
        color: '#00ff88',
        tags: [
            { label: 'LFP Battery Bank', color: '#00ff88' },
            { label: 'Charge Controller', color: '#a78bfa' },
            { label: 'Central Control Unit', color: '#a78bfa' },
            { label: 'Internal Wiring', color: '#00cc66' },
        ],
    },
    night: {
        title: '💡 Smart Lighting · AUTO ON',
        color: '#ffe066',
        tags: [
            { label: 'LED Streetlight', color: '#ffe066' },
            { label: '100 lm/W Efficiency', color: '#ffe066' },
            { label: 'Auto-ON · LDR Sensor', color: '#ffe066' },
            { label: 'LED Arm', color: '#cccc66' },
            { label: 'Ground Illumination', color: '#cccc66' },
        ],
    },
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function MobileSceneInfo() {
    const scene = useSceneStore(s => s.currentScene)
    const panelRef = useRef()
    const prevScene = useRef(null)

    const info = SCENE_INFO[scene] || SCENE_INFO.hero

    // Animate in when scene changes
    useEffect(() => {
        const el = panelRef.current
        if (!el) return
        if (prevScene.current === scene) return
        prevScene.current = scene

        // Quick pop-up animation
        el.style.transition = 'none'
        el.style.opacity = '0'
        el.style.transform = 'translateY(18px)'
        const raf = requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                el.style.transition = 'opacity 0.45s ease, transform 0.45s ease'
                el.style.opacity = '1'
                el.style.transform = 'translateY(0)'
            })
        })
        return () => cancelAnimationFrame(raf)
    }, [scene])

    return (
        /* Only visible on mobile (< md = 768px). Hidden on desktop via Tailwind. */
        <div className="block md:hidden fixed bottom-0 left-0 right-0 z-30 pointer-events-none"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
            <div
                ref={panelRef}
                style={{
                    margin: '0 10px 10px',
                    background: 'rgba(4, 14, 10, 0.88)',
                    border: `1px solid ${info.color}30`,
                    borderTop: `2px solid ${info.color}90`,
                    borderRadius: '14px',
                    padding: '12px 14px 14px',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    boxShadow: `0 -4px 32px ${info.color}14, 0 2px 24px rgba(0,0,0,0.5)`,
                    opacity: 1,
                }}
            >
                {/* Scene title */}
                <div style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: info.color,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                    textShadow: `0 0 10px ${info.color}66`,
                }}>
                    {info.title}
                </div>

                {/* Annotation tags — scrollable row */}
                <div style={{
                    display: 'flex',
                    gap: '6px',
                    overflowX: 'auto',
                    paddingBottom: '2px',
                    /* Hide scrollbar but keep scrollable */
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                }}>
                    {info.tags.map(({ label, color }) => (
                        <div key={label} style={{
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            background: `${color}0f`,
                            border: `1px solid ${color}40`,
                            borderRadius: '8px',
                            padding: '4px 10px',
                            fontFamily: 'Space Grotesk, sans-serif',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            color,
                            letterSpacing: '0.03em',
                            whiteSpace: 'nowrap',
                            boxShadow: `0 0 8px ${color}18`,
                        }}>
                            {/* Accent dot */}
                            <span style={{
                                display: 'inline-block',
                                width: 5, height: 5,
                                borderRadius: '50%',
                                background: color,
                                boxShadow: `0 0 6px ${color}`,
                                flexShrink: 0,
                            }} />
                            {label}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
