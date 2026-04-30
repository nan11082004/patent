import { useEffect, useRef, useState } from 'react'

function useWindowWidth() {
    const [w, setW] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200)
    useEffect(() => {
        const h = () => setW(window.innerWidth)
        window.addEventListener('resize', h, { passive: true })
        return () => window.removeEventListener('resize', h)
    }, [])
    return w
}

const ENERGY_SOURCES = [
    { icon: '☀️', label: 'Solar', color: '#DAA520', glow: 'rgba(218,165,32,0.35)' },
    { icon: '🌀', label: 'Wind', color: '#00d4ff', glow: 'rgba(0,212,255,0.35)' },
    { icon: '⚡', label: 'Vibration', color: '#ff6b35', glow: 'rgba(255,107,53,0.35)' },
]

const STATS = [
    { val: '3', label: 'Energy Sources' },
    { val: '100%', label: 'Self-Powered' },
    { val: '24/7', label: 'Operation' },
    { val: '0', label: 'Grid Dependency' },
]

function EnergyChip({ icon, label, color, glow, delay }) {
    const ref = useRef()
    useEffect(() => {
        const el = ref.current
        if (!el) return
        el.style.opacity = '0'
        el.style.transform = 'translateY(12px)'
        const t = setTimeout(() => {
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
        }, delay)
        return () => clearTimeout(t)
    }, [delay])

    return (
        <div ref={ref} style={{
            display: 'flex', alignItems: 'center', gap: '7px',
            background: `rgba(4,14,8,0.85)`,
            border: `1px solid ${color}55`,
            borderRadius: '999px',
            padding: '7px 16px 7px 10px',
            boxShadow: `0 0 18px ${glow}, inset 0 0 8px ${color}11`,
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            whiteSpace: 'nowrap',
        }}>
            <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>{icon}</span>
            <span style={{
                fontSize: '0.78rem', fontWeight: 700,
                color: color, letterSpacing: '0.06em',
                fontFamily: 'Space Grotesk, sans-serif',
                textShadow: `0 0 8px ${glow}`,
            }}>{label}</span>
        </div>
    )
}

function Arrow({ color }) {
    return (
        <div style={{
            display: 'flex', alignItems: 'center',
            color: '#ffffff33', fontSize: '1rem',
            padding: '0 2px', userSelect: 'none',
        }}>
            <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
                <line x1="0" y1="6" x2="16" y2="6" stroke={color} strokeWidth="1.2" strokeOpacity="0.5" />
                <polyline points="12,2 18,6 12,10" stroke={color} strokeWidth="1.2" strokeOpacity="0.5" fill="none" />
            </svg>
        </div>
    )
}

export default function HeroSection() {
    const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    const headRef = useRef()
    const badgeRef = useRef()
    const vw = useWindowWidth()
    const isMobile = vw < 768

    useEffect(() => {
        const els = [badgeRef.current, headRef.current].filter(Boolean)
        els.forEach((el, i) => {
            el.style.opacity = '0'
            el.style.transform = 'translateY(20px)'
            setTimeout(() => {
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
                el.style.opacity = '1'
                el.style.transform = 'translateY(0)'
            }, i * 150)
        })
    }, [])

    return (
        <div style={{
            height: '100%',
            display: 'flex',
            alignItems: isMobile ? 'flex-start' : 'center',
            padding: isMobile ? '0' : '0 5% 0 5%',
            paddingTop: '0',
            overflowY: isMobile ? 'auto' : 'visible',
        }}>
            <div style={{
                maxWidth: isMobile ? '100%' : '560px',
                width: '100%',
                padding: isMobile ? '90px 6% 32px 6%' : undefined,
                paddingTop: isMobile ? '90px' : undefined,
                /* Dark glassmorphism backdrop on mobile so 3D doesn't bleed through */
                background: isMobile ? 'linear-gradient(180deg, rgba(4,12,9,0.97) 0%, rgba(4,12,9,0.92) 80%, rgba(4,12,9,0.0) 100%)' : undefined,
                minHeight: isMobile ? '100%' : undefined,
            }}>

                {/* ── Badge ── */}
                <div ref={badgeRef} style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    background: 'rgba(0,255,136,0.08)',
                    border: '1px solid rgba(0,255,136,0.25)',
                    color: '#00ff88',
                    borderRadius: '999px',
                    padding: '6px 14px',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    marginBottom: isMobile ? '14px' : '22px',
                    textTransform: 'uppercase',
                    backdropFilter: 'blur(8px)',
                }}>
                    🏆 Patent Innovation · Renewable Energy
                </div>

                {/* ── Headline ── */}
                <div ref={headRef}>
                    <h1 style={{
                        fontSize: isMobile ? 'clamp(1.6rem, 7vw, 2.4rem)' : 'clamp(2rem, 4.2vw, 3.6rem)',
                        fontWeight: 900,
                        lineHeight: 1.08,
                        marginBottom: '10px',
                        color: '#ffffff',
                    }}>
                        Powering the Future<br />
                        <span style={{
                            background: 'linear-gradient(90deg, #00ff88 0%, #00d4ff 50%, #DAA520 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>
                            with Hybrid Energy
                        </span>
                    </h1>
                </div>

                {/* ── Energy source chips with arrow connectors ── */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    flexWrap: 'wrap', marginBottom: isMobile ? '14px' : '22px',
                }}>
                    {ENERGY_SOURCES.map((src, i) => (
                        <div key={src.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <EnergyChip {...src} delay={300 + i * 120} />
                            {i < ENERGY_SOURCES.length - 1 && (
                                <Arrow color={ENERGY_SOURCES[i + 1].color} />
                            )}
                        </div>
                    ))}
                    {!isMobile && (
                        <div style={{
                            marginLeft: '10px',
                            fontSize: '0.72rem', fontWeight: 700,
                            color: '#00ff8899',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            fontFamily: 'Space Grotesk, sans-serif',
                            whiteSpace: 'nowrap',
                        }}>
                            — One Smart System
                        </div>
                    )}
                </div>

                {/* ── Description ── */}
                <p style={{
                    color: '#8899aa',
                    fontSize: isMobile ? '0.85rem' : '0.93rem',
                    lineHeight: 1.7,
                    marginBottom: isMobile ? '20px' : '28px',
                    maxWidth: isMobile ? '100%' : '440px',
                }}>
                    A fully self-powered streetlight harvesting energy from the sun,
                    wind, and road vibrations — 24/7, in any weather condition,
                    zero grid dependency.
                </p>

                {/* ── CTA Buttons ── */}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: isMobile ? '20px' : '28px' }}>
                    <button
                        onClick={() => scrollTo('#s-solar')}
                        style={{
                            padding: isMobile ? '11px 20px' : '12px 26px',
                            background: 'linear-gradient(135deg, #00ff88, #00cc6a)',
                            color: '#040c09',
                            borderRadius: '12px',
                            fontWeight: 800,
                            fontSize: isMobile ? '0.8rem' : '0.85rem',
                            border: 'none',
                            cursor: 'pointer',
                            boxShadow: '0 4px 24px rgba(0,255,136,0.35)',
                            transition: 'all 0.2s ease',
                            letterSpacing: '0.02em',
                        }}
                        onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 32px rgba(0,255,136,0.5)' }}
                        onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 24px rgba(0,255,136,0.35)' }}
                    >
                        Experience the Technology ↓
                    </button>
                    <button
                        onClick={() => scrollTo('#s-diagrams')}
                        style={{
                            padding: isMobile ? '11px 20px' : '12px 26px',
                            background: 'rgba(0,255,136,0.06)',
                            border: '1px solid rgba(0,255,136,0.2)',
                            color: '#ffffff',
                            borderRadius: '12px',
                            fontWeight: 600,
                            fontSize: isMobile ? '0.8rem' : '0.85rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            backdropFilter: 'blur(8px)',
                        }}
                        onMouseEnter={e => { e.target.style.borderColor = '#00ff88'; e.target.style.color = '#00ff88'; e.target.style.transform = 'translateY(-2px)' }}
                        onMouseLeave={e => { e.target.style.borderColor = 'rgba(0,255,136,0.2)'; e.target.style.color = '#ffffff'; e.target.style.transform = 'translateY(0)' }}
                    >
                        📐 View Patent Diagrams
                    </button>
                </div>

                {/* ── Stats row ── */}
                <div style={{
                    display: 'flex', gap: isMobile ? '20px' : '16px', flexWrap: 'wrap',
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(0,255,136,0.1)',
                }}>
                    {STATS.map(({ val, label }) => (
                        <div key={label} style={{ textAlign: 'center' }}>
                            <span style={{
                                display: 'block',
                                fontSize: isMobile ? '1.4rem' : '1.7rem',
                                fontWeight: 900,
                                color: '#00ff88',
                                fontFamily: 'Space Grotesk, monospace',
                                lineHeight: 1.1,
                            }}>{val}</span>
                            <span style={{
                                fontSize: '0.58rem',
                                color: '#8899aa',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                            }}>{label}</span>
                        </div>
                    ))}
                </div>

                {/* ── Scroll cue ── */}
                {!isMobile && (
                    <div style={{
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'flex-start', gap: '4px',
                        marginTop: '28px', color: '#8899aa', fontSize: '0.7rem',
                        animation: 'bounce 1.5s infinite',
                    }}>
                        <div style={{
                            width: '14px', height: '14px',
                            borderRight: '2px solid #00ff88',
                            borderBottom: '2px solid #00ff88',
                            transform: 'rotate(45deg)',
                            marginLeft: '8px',
                        }} />
                        <span>Scroll to Explore</span>
                    </div>
                )}

            </div>
        </div>
    )
}

