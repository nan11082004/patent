import { useState, useEffect } from 'react'
import { useSceneStore } from '../store/sceneStore'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const h = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', h, { passive: true })
        return () => window.removeEventListener('scroll', h)
    }, [])

    const navLinks = [
        { label: 'Home', href: '#s-hero' },
        { label: 'Solar', href: '#s-solar' },
        { label: 'Wind', href: '#s-wind' },
        { label: 'Vibration', href: '#s-vibration' },
        { label: 'Battery', href: '#s-battery' },
        { label: 'Night', href: '#s-night' },
        { label: 'Deep Dive', href: '#s-deepdive' },
    ]

    // Scroll to sectionTop + 20% of viewport height.
    // This clears the previous section (hero = 100vh) and activates the
    // ScrollTrigger 'top center' on the FIRST click without going too deep.
    const scrollTo = id => {
        const el = document.querySelector(id)
        if (!el) return
        if (id === '#s-hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
            const elTop = el.getBoundingClientRect().top + window.scrollY
            // Push 20vh past the section start so hero is gone & trigger fires
            const offset = elTop + window.innerHeight * 0.20
            window.scrollTo({ top: offset, behavior: 'smooth' })
        }
        setMenuOpen(false)
    }

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 lg:px-8 transition-all duration-300 ${scrolled ? 'py-2.5 bg-[#040c09]/95 backdrop-blur-xl border-b border-[#00ff88]/10' : 'py-4 bg-[#040c09]/80 backdrop-blur-md'}`}>
                {/* Brand */}
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00ff88] to-[#00cc6a] flex items-center justify-center text-[#040c09] font-bold text-sm shadow-[0_0_14px_rgba(0,255,136,0.4)]">
                        ⚡
                    </div>
                    <span className="font-space font-bold text-[#00ff88]">
                        <span className="hidden xl:inline text-[1rem]">Hybrid Renewable Street Pole</span>
                        <span className="hidden lg:inline xl:hidden text-[0.95rem]">HR Street Pole</span>
                        <span className="lg:hidden text-[0.9rem]">HR Street Pole</span>
                    </span>
                </div>

                {/* Desktop links */}
                <ul className="hidden lg:flex items-center gap-7">
                    {navLinks.map(l => (
                        <li key={l.label}>
                            {l.label === 'Deep Dive' ? (
                                <button onClick={() => scrollTo(l.href)} className="text-[#00ff88] text-sm font-bold tracking-wide border border-[#00ff88]/30 rounded-full px-3 py-1 hover:bg-[#00ff88]/10 hover:border-[#00ff88] transition-all duration-200">
                                    ⚙️ {l.label}
                                </button>
                            ) : (
                                <button onClick={() => scrollTo(l.href)} className="text-[#8899aa] hover:text-[#00ff88] text-sm font-medium tracking-wide transition-colors duration-200">
                                    {l.label}
                                </button>
                            )}
                        </li>
                    ))}
                </ul>

                {/* Right side: Simulate + Hamburger */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => {
                            const sects = ['#s-solar', '#s-wind', '#s-vibration', '#s-battery', '#s-night']
                            const scrollToSect = (id) => {
                                const el = document.querySelector(id)
                                if (!el) return
                                const elTop = el.getBoundingClientRect().top + window.scrollY
                                window.scrollTo({ top: elTop + window.innerHeight * 0.20, behavior: 'smooth' })
                            }
                            scrollToSect(sects[0])
                            let t = 0
                            sects.slice(1).forEach((id, i) => {
                                t += 3000 + i * 200
                                setTimeout(() => scrollToSect(id), t)
                            })
                            setMenuOpen(false)
                        }}
                        className="px-3 py-1.5 lg:px-4 lg:py-2 bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-[#040c09] rounded-lg font-bold text-xs lg:text-sm tracking-wide shadow-[0_0_18px_rgba(0,255,136,0.3)] hover:scale-105 hover:shadow-[0_0_28px_rgba(0,255,136,0.5)] transition-all duration-200"
                    >
                        ▶ Simulate
                    </button>

                    {/* Hamburger — mobile only */}
                    <button
                        className="lg:hidden flex flex-col gap-[5px] p-1.5"
                        onClick={() => setMenuOpen(o => !o)}
                        aria-label="Toggle menu"
                    >
                        <span className={`block w-5 h-0.5 bg-[#00ff88] rounded transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                        <span className={`block w-5 h-0.5 bg-[#00ff88] rounded transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                        <span className={`block w-5 h-0.5 bg-[#00ff88] rounded transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
                    </button>
                </div>
            </nav>

            {/* Mobile drawer */}
            <div className={`fixed top-0 left-0 right-0 z-40 bg-[#040c09]/97 backdrop-blur-2xl border-b border-[#00ff88]/15 transition-all duration-300 ease-out overflow-hidden lg:hidden ${menuOpen ? 'max-h-screen pt-16 pb-6' : 'max-h-0'}`}>
                <ul className="flex flex-col px-6 gap-1">
                    {navLinks.map(l => (
                        <li key={l.label}>
                            <button
                                onClick={() => scrollTo(l.href)}
                                className={`w-full text-left py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${l.label === 'Deep Dive' ? 'text-[#00ff88] border border-[#00ff88]/25 bg-[#00ff88]/05' : 'text-[#ccd8cc] hover:text-[#00ff88] hover:bg-[#00ff88]/05'}`}
                            >
                                {l.label === 'Deep Dive' ? `⚙️ ${l.label}` : l.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}
