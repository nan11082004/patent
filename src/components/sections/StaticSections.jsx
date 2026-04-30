// All static content sections (Advantages, Components, Patent Diagrams, Applications, Footer)
// These all have solid dark backgrounds so the 3D canvas is hidden beneath them.

const ADV = [
    { icon: '🌍', title: 'Eco-Friendly', desc: '100% renewable. Zero carbon. Zero fossil fuels.' },
    { icon: '⚡', title: 'Always On', desc: '3 independent sources ensure no blackouts, ever.' },
    { icon: '💰', title: 'Cost Effective', desc: 'Zero electricity bills. Minimal maintenance cost.' },
    { icon: '🏙️', title: 'Smart City Ready', desc: 'IoT-enabled, scalable from highways to rural roads.' },
    { icon: '🛡️', title: 'Resilient', desc: 'No grid dependency. Disaster-proof operation.' },
    { icon: '📡', title: 'Scalable', desc: 'One pole or a thousand — modular and upgradeable.' },
]

const COMPS = [
    { icon: '🌤️', title: 'Solar Panel', desc: 'Monocrystalline silicon cells at optimal tilt. Mounted on adjustable bracket.', tag: 'Primary Source', glow: 'shadow-[0_0_30px_rgba(255,215,0,0.08)]', border: 'border-[#FFD700]/20' },
    { icon: '🌀', title: 'Vertical-Axis Wind Turbine', desc: 'VAWT captures wind from all directions. Effective at low speeds (2–3 m/s).', tag: 'Secondary Source', glow: 'shadow-[0_0_30px_rgba(0,212,255,0.08)]', border: 'border-[#00d4ff]/20' },
    { icon: '📳', title: 'Vibration Harvesting Module', desc: 'Piezoelectric transducers convert mechanical stress from traffic into electricity.', tag: 'Tertiary Source', glow: 'shadow-[0_0_30px_rgba(255,107,53,0.08)]', border: 'border-[#ff6b35]/20' },
    { icon: '🔋', title: 'Rechargeable Battery Bank', desc: 'LFP batteries store harvested energy for reliable 24/7 lighting operation.', tag: 'Energy Storage', glow: 'shadow-[0_0_30px_rgba(0,255,136,0.1)]', border: 'border-[#00ff88]/25' },
    { icon: '🤖', title: 'Hybrid Charge Controller', desc: 'Intelligent MPPT controller manages all three sources with overcharge protection.', tag: 'Power Management', glow: 'shadow-[0_0_30px_rgba(167,139,250,0.08)]', border: 'border-[#a78bfa]/20' },
    { icon: '💡', title: 'LED Streetlight + Sensor', desc: 'High-lumen LED with integrated LDR sensor for automatic day/night switching.', tag: 'Light Output', glow: '', border: 'border-white/10' },
]

const APPS = ['🛣️ Highways', '🏘️ Rural Areas', '🏙️ Smart Cities', '🏫 Campuses', '🛤️ Bridges', '🏖️ Coastal Roads', '🏭 Industrial Zones', '🌿 Parks']

// ─── Advantages ─────────────────────────────────────────────────────────────
function Advantages() {
    return (
        <section id="s-advantages" className="relative z-10 bg-gradient-to-b from-[#040c09] to-[#081510] border-t border-[#00ff88]/10 py-24 px-[5%]">
            <div className="text-center mb-14">
                <div className="inline-block bg-[#00ff88]/10 border border-[#00ff88]/25 text-[#00ff88] rounded-full px-4 py-1 text-xs font-bold tracking-widest uppercase mb-4">Why This System</div>
                <h2 className="text-[clamp(1.7rem,3vw,2.8rem)] font-black mb-3">Built for the <span className="gradient-text">Smart City Era</span></h2>
                <p className="text-[#8899aa] max-w-md mx-auto text-[0.95rem]">Resilient, scalable, and entirely self-powered — the future of street lighting</p>
            </div>

            {/* Problem vs Solution */}
            <div className="flex gap-4 max-w-3xl mx-auto flex-wrap justify-center mb-14">
                <div className="flex-1 min-w-[240px] glass rounded-2xl p-6 border border-red-500/20">
                    <h3 className="font-bold mb-4 text-red-400">❌ Traditional Systems</h3>
                    <ul className="space-y-2 text-sm text-[#8899aa]">
                        {['Grid-dependent — fails during power cuts', 'Solar-only — fails in cloudy weather', 'Wind-only — unreliable wind conditions', 'Wasted energy — vibrations ignored', 'High maintenance & grid bills'].map(i => <li key={i} className="pl-3 border-l-2 border-red-500/30">{i}</li>)}
                    </ul>
                </div>
                <div className="flex items-center justify-center flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-[#00ff88] flex items-center justify-center font-black text-[#040c09] text-sm shadow-[0_0_20px_rgba(0,255,136,0.3)]">VS</div>
                </div>
                <div className="flex-1 min-w-[240px] glass rounded-2xl p-6 border border-[#00ff88]/20">
                    <h3 className="font-bold mb-4 text-[#00ff88]">✅ Hybrid System</h3>
                    <ul className="space-y-2 text-sm text-[#8899aa]">
                        {['Fully self-powered — no grid required', 'Triple redundancy — 3 independent sources', 'All-weather — day, night, rain, calm', 'Vibration capture — zero energy wasted', 'Zero operating cost — purely renewable'].map(i => <li key={i} className="pl-3 border-l-2 border-[#00ff88]/40">{i}</li>)}
                    </ul>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                {ADV.map(a => (
                    <div key={a.title} className="reveal-item glass border border-[#00ff88]/12 rounded-2xl p-6 text-center hover:-translate-y-1.5 hover:border-[#00ff88]/35 transition-all duration-300 group">
                        <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform duration-300">{a.icon}</span>
                        <h3 className="font-bold text-sm mb-1.5">{a.title}</h3>
                        <p className="text-[0.82rem] text-[#8899aa]">{a.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

// ─── Components ──────────────────────────────────────────────────────────────
function Components() {
    return (
        <section id="s-components" className="relative z-10 bg-[#081510]/98 border-t border-[#00ff88]/08 py-24 px-[5%]">
            <div className="text-center mb-14">
                <div className="inline-block bg-[#00ff88]/10 border border-[#00ff88]/25 text-[#00ff88] rounded-full px-4 py-1 text-xs font-bold tracking-widest uppercase mb-4">Components</div>
                <h2 className="text-[clamp(1.7rem,3vw,2.8rem)] font-black mb-3">System <span className="gradient-text">Architecture</span></h2>
                <p className="text-[#8899aa] max-w-md mx-auto">Every component working in perfect harmony</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
                {COMPS.map(c => (
                    <div key={c.title} className={`reveal-item glass ${c.border} ${c.glow} rounded-2xl p-6 hover:-translate-y-1 hover:${c.border.replace('/20', '/45').replace('/25', '/50')} transition-all duration-300`}>
                        <span className="text-3xl mb-3 block">{c.icon}</span>
                        <h3 className="font-bold text-sm mb-2">{c.title}</h3>
                        <p className="text-[0.84rem] text-[#8899aa] mb-3 leading-6">{c.desc}</p>
                        <span className="text-xs px-2.5 py-1 bg-[#00ff88]/10 border border-[#00ff88]/25 text-[#00ff88] rounded-full font-semibold">{c.tag}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}

// ─── Patent Diagrams (SVG) ────────────────────────────────────────────────────
function PatentDiagrams() {
    const [active, setActive] = useState('fig1')

    const tabs = [
        { id: 'fig1', label: 'FIG-1 · Design & Composition' },
        { id: 'fig2', label: 'FIG-2 · Mechanical Structure' },
        { id: 'fig3', label: 'FIG-3 · Working Flow Diagram' },
    ]

    return (
        <section id="s-diagrams" className="relative z-10 bg-[#040c09]/99 border-t border-[#00ff88]/08 py-24 px-[5%]">
            <div className="text-center mb-10">
                <div className="inline-block bg-[#00ff88]/10 border border-[#00ff88]/25 text-[#00ff88] rounded-full px-4 py-1 text-xs font-bold tracking-widest uppercase mb-4">Patent Drawings</div>
                <h2 className="text-[clamp(1.7rem,3vw,2.8rem)] font-black mb-3">Technical <span className="gradient-text">Figures</span></h2>
                <p className="text-[#8899aa]">Official patent representations — design composition, mechanical structure, and working flow</p>
            </div>

            <div className="flex gap-2 flex-wrap justify-center mb-8">
                {tabs.map(t => (
                    <button key={t.id} onClick={() => setActive(t.id)} className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${active === t.id ? 'bg-[#00ff88]/12 border-[#00ff88] text-[#00ff88] shadow-[0_0_12px_rgba(0,255,136,0.15)]' : 'bg-transparent border-[#00ff88]/15 text-[#8899aa] hover:border-[#00ff88]/40 hover:text-white'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            <div className="max-w-5xl mx-auto glass rounded-2xl p-6 border border-[#00ff88]/10">
                <div className="flex items-center gap-3 border-b border-[#00ff88]/10 pb-3 mb-3">
                    <span className="text-[#00ff88] bg-[#00ff88]/10 border border-[#00ff88]/30 rounded px-2 py-0.5 text-[0.65rem] font-black tracking-widest uppercase">{active.toUpperCase()}</span>
                    <span className="text-[0.78rem] text-white/50 uppercase tracking-widest font-semibold">
                        {active === 'fig1' ? 'WORKING PROTOTYPE / DESIGN / COMPOSITION' : active === 'fig2' ? 'MECHANICAL STRUCTURE' : 'WORKING FLOW DIAGRAM'}
                    </span>
                </div>
                <p className="text-xs text-[#8899aa] italic mb-4">Hybrid Wind-Solar Streetlight Pole with Vibration-Based Energy Harvesting Module</p>
                <div className="overflow-x-auto">{active === 'fig1' ? <Fig1Svg /> : active === 'fig2' ? <Fig2Svg /> : <Fig3Svg />}</div>
            </div>
        </section>
    )
}

// ─── Applications ─────────────────────────────────────────────────────────────
function Applications() {
    return (
        <section id="s-applications" className="relative z-10 bg-[#081510]/98 border-t border-[#00ff88]/08 py-20 px-[5%]">
            <div className="text-center mb-10">
                <div className="inline-block bg-[#00ff88]/10 border border-[#00ff88]/25 text-[#00ff88] rounded-full px-4 py-1 text-xs font-bold tracking-widest uppercase mb-4">Applications</div>
                <h2 className="text-[clamp(1.7rem,3vw,2.8rem)] font-black">Where It <span className="gradient-text">Shines</span></h2>
            </div>
            <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
                {APPS.map(a => (
                    <div key={a} className="reveal-item glass border border-[#00ff88]/12 rounded-xl px-5 py-4 flex flex-col items-center gap-1.5 min-w-[90px] hover:border-[#00ff88]/40 hover:-translate-y-1 hover:bg-[#00ff88]/08 transition-all duration-200 cursor-pointer group">
                        <span className="text-2xl">{a.split(' ')[0]}</span>
                        <span className="text-[0.72rem] text-[#8899aa] font-semibold group-hover:text-white transition-colors">{a.split(' ').slice(1).join(' ')}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
    return (
        <footer className="relative z-10 bg-[#040c09] border-t border-[#00ff88]/08 py-10 px-[5%]">
            <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex items-center gap-2.5 font-space font-bold text-lg text-[#00ff88]">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00ff88] to-[#00cc6a] flex items-center justify-center text-[#040c09] text-sm shadow-[0_0_14px_rgba(0,255,136,0.4)]">⚡</div>
                    HybridLight
                </div>
                <p className="text-[#8899aa] text-sm max-w-md">Hybrid Wind-Solar Streetlight Pole with Vibration-Based Energy Harvesting Module</p>
                <p className="text-[#8899aa]/50 text-xs tracking-widest">PATENT INNOVATION PROJECT · 2026</p>
                <div className="flex gap-2 flex-wrap justify-center">
                    {['☀️ Solar', '💨 Wind', '📳 Vibration', '🔋 Storage', '💡 Lighting'].map(b => (
                        <span key={b} className="text-xs px-3 py-1 glass border border-[#00ff88]/12 rounded-full text-[#8899aa]">{b}</span>
                    ))}
                </div>

                {/* Divider */}
                <div className="w-full max-w-xs border-t border-[#00ff88]/08 my-1" />

                {/* Designer credit */}
                <div className="flex items-center gap-3">
                    <span className="text-[#8899aa]/60 text-xs tracking-wide">Designed &amp; Developed by</span>
                    <a
                        href="https://www.linkedin.com/in/mogalapu-/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 group"
                        title="Mogalapu Karthikeya Rama Ragavendra on LinkedIn"
                    >
                        {/* LinkedIn icon */}
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="transition-all duration-200 group-hover:scale-110">
                            <rect width="24" height="24" rx="4" fill="#0A66C2" />
                            <path d="M7.2 9.6H4.8V19.2H7.2V9.6Z" fill="white" />
                            <circle cx="6" cy="6.6" r="1.4" fill="white" />
                            <path d="M19.2 13.2C19.2 11.1 17.9 9.4 15.8 9.4C14.7 9.4 13.8 9.9 13.2 10.7V9.6H10.8V19.2H13.2V14C13.2 12.8 14 11.8 15.2 11.8C16.4 11.8 16.8 12.7 16.8 13.8V19.2H19.2V13.2Z" fill="white" />
                        </svg>
                        <span className="text-xs font-semibold text-white/70 group-hover:text-[#00ff88] transition-colors duration-200">
                            Mogalapu Karthikeya Rama Ragavendra
                        </span>
                    </a>
                </div>

                {/* Email */}
                <a
                    href="mailto:karthikeyamogalapu@gmail.com"
                    className="text-[#8899aa]/60 text-xs tracking-wide hover:text-[#00ff88] transition-colors duration-200"
                >
                    karthikeyamogalapu@gmail.com
                </a>
            </div>
        </footer>
    )
}

// ─── SVG Diagrams (preserved from previous implementation) ────────────────────
function Fig1Svg() {
    return (
        <svg viewBox="0 0 920 680" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            <defs>
                <marker id="a1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#00ff88" /></marker>
                <marker id="a1W" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="rgba(240,248,242,0.7)" /></marker>
                <marker id="a1O" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#ff6b35" /></marker>
                <filter id="gl1"><feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <line x1="20" y1="626" x2="385" y2="626" stroke="rgba(0,255,136,0.55)" strokeWidth="1.5" />
            <path d="M20,638 Q43,626 66,638 Q89,650 112,638 Q135,626 158,638 Q181,650 204,638 Q227,626 250,638 Q273,650 296,638 Q319,626 342,638 Q365,650 385,638" fill="none" stroke="rgba(0,255,136,0.4)" strokeWidth="1.5" />
            <text x="120" y="672" fontSize="11" fill="rgba(255,107,53,0.85)">Vibrations from Traffic</text>
            <rect x="158" y="590" width="84" height="36" rx="2" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.5)" strokeWidth="1.5" />
            <rect x="153" y="570" width="94" height="20" rx="2" fill="rgba(255,107,53,0.1)" stroke="rgba(255,107,53,0.65)" strokeWidth="1.5" strokeDasharray="5,3" />
            <text x="200" y="583" textAnchor="middle" fontSize="9" fill="rgba(255,107,53,0.9)">VIBRATION MODULE</text>
            <rect x="191" y="118" width="18" height="452" rx="2" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.75)" strokeWidth="1.8" filter="url(#gl1)" />
            <rect x="163" y="320" width="74" height="58" rx="3" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.5)" strokeWidth="1.5" strokeDasharray="6,3" />
            <text x="200" y="345" textAnchor="middle" fontSize="11" fill="rgba(240,248,242,0.85)">Hybrid Charge</text>
            <text x="200" y="362" textAnchor="middle" fontSize="11" fill="rgba(240,248,242,0.85)">Controller</text>
            <line x1="200" y1="28" x2="200" y2="118" stroke="rgba(0,255,136,0.6)" strokeWidth="1.5" />
            <circle cx="200" cy="116" r="11" fill="rgba(0,255,136,0.12)" stroke="rgba(0,255,136,0.8)" strokeWidth="1.8" filter="url(#gl1)" />
            <path d="M200,26 C164,44 164,98 200,116" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.9)" strokeWidth="2" filter="url(#gl1)" />
            <path d="M200,26 C236,44 236,98 200,116" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.9)" strokeWidth="2" filter="url(#gl1)" />
            <line x1="191" y1="190" x2="96" y2="183" stroke="rgba(0,255,136,0.7)" strokeWidth="2" />
            <g transform="rotate(-9,66,188)"><rect x="24" y="170" width="82" height="45" rx="2" fill="rgba(0,60,200,0.22)" stroke="rgba(0,140,255,0.85)" strokeWidth="1.8" /><line x1="51" y1="170" x2="51" y2="215" stroke="rgba(0,100,210,0.5)" strokeWidth="0.8" /><line x1="78" y1="170" x2="78" y2="215" stroke="rgba(0,100,210,0.5)" strokeWidth="0.8" /><line x1="24" y1="185" x2="106" y2="185" stroke="rgba(0,100,210,0.5)" strokeWidth="0.8" /><line x1="24" y1="200" x2="106" y2="200" stroke="rgba(0,100,210,0.5)" strokeWidth="0.8" /></g>
            <line x1="209" y1="220" x2="328" y2="220" stroke="rgba(0,255,136,0.7)" strokeWidth="2" />
            <rect x="328" y="208" width="64" height="24" rx="4" fill="rgba(255,255,180,0.1)" stroke="rgba(255,255,180,0.75)" strokeWidth="1.8" />
            <line x1="236" y1="70" x2="294" y2="57" stroke="rgba(0,255,136,0.45)" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#a1)" />
            <text x="298" y="57" fontSize="11" fill="rgba(240,248,242,0.82)">Vertical-Axis Wind Turbine</text>
            <text x="16" y="145" fontSize="11" fill="rgba(240,248,242,0.82)">Solar Panel Assembly</text>
            <line x1="163" y1="349" x2="60" y2="349" stroke="rgba(0,255,136,0.5)" strokeWidth="1" strokeDasharray="4,3" />
            <text x="58" y="344" textAnchor="end" fontSize="11" fill="rgba(0,255,136,0.9)">Hybrid Renewable Power</text>
            <line x1="360" y1="208" x2="360" y2="164" stroke="rgba(255,255,180,0.5)" strokeWidth="1" strokeDasharray="4,3" />
            <line x1="360" y1="164" x2="410" y2="164" stroke="rgba(255,255,180,0.5)" strokeWidth="1" markerEnd="url(#a1W)" />
            <text x="412" y="161" fontSize="11" fill="rgba(255,255,180,0.85)">High-Efficiency LED Streetlight</text>
            <rect x="450" y="78" width="440" height="500" rx="6" fill="rgba(0,255,136,0.02)" stroke="rgba(0,255,136,0.3)" strokeWidth="1.5" strokeDasharray="9,5" />
            <rect x="496" y="108" width="200" height="60" rx="5" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.65)" strokeWidth="1.5" />
            <text x="596" y="135" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(240,248,242,0.9)">Hybrid Charge</text>
            <text x="596" y="155" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(240,248,242,0.9)">Controller</text>
            <line x1="596" y1="168" x2="596" y2="213" stroke="rgba(0,255,136,0.7)" strokeWidth="1.5" markerEnd="url(#a1)" />
            <rect x="496" y="213" width="200" height="60" rx="5" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.65)" strokeWidth="1.5" />
            <text x="596" y="240" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(240,248,242,0.9)">Hybrid Charge</text>
            <text x="596" y="260" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(240,248,242,0.9)">Controller</text>
            <line x1="596" y1="273" x2="596" y2="318" stroke="rgba(0,255,136,0.7)" strokeWidth="1.5" markerEnd="url(#a1)" />
            <rect x="496" y="318" width="200" height="55" rx="5" fill="rgba(0,200,80,0.09)" stroke="rgba(0,255,136,0.75)" strokeWidth="1.5" />
            <text x="596" y="351" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(0,255,136,0.9)">Rechargeable Battery</text>
            <line x1="596" y1="373" x2="596" y2="415" stroke="rgba(0,255,136,0.7)" strokeWidth="1.5" markerEnd="url(#a1)" />
            <rect x="472" y="415" width="248" height="90" rx="5" fill="rgba(167,139,250,0.07)" stroke="rgba(167,139,250,0.65)" strokeWidth="1.5" />
            <text x="596" y="440" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(240,248,242,0.9)">Central Control Unit</text>
            <text x="596" y="460" textAnchor="middle" fontSize="11" fill="rgba(167,139,250,0.9)">Microcontroller</text>
            <text x="596" y="477" textAnchor="middle" fontSize="9.5" fill="rgba(167,139,250,0.7)">(Sensors: Solar, Wind, Vibration, Light)</text>
            <rect x="496" y="530" width="200" height="42" rx="5" fill="rgba(0,200,80,0.08)" stroke="rgba(0,255,136,0.55)" strokeWidth="1.3" />
            <text x="596" y="556" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(0,255,136,0.9)">Rechargeable Battery</text>
            <line x1="458" y1="138" x2="496" y2="138" stroke="rgba(0,255,136,0.6)" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#a1)" />
            <line x1="458" y1="243" x2="496" y2="243" stroke="rgba(0,255,136,0.6)" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#a1)" />
            <line x1="458" y1="345" x2="496" y2="345" stroke="rgba(0,255,136,0.6)" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#a1)" />
            <line x1="458" y1="551" x2="496" y2="551" stroke="rgba(0,255,136,0.6)" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#a1)" />
            <line x1="458" y1="458" x2="472" y2="458" stroke="rgba(255,107,53,0.65)" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#a1O)" />
            <text x="455" y="455" textAnchor="end" fontSize="9.5" fill="rgba(255,107,53,0.8)">Vibrations from Traffic</text>
            <line x1="696" y1="138" x2="760" y2="138" stroke="rgba(255,255,180,0.65)" strokeWidth="1.5" markerEnd="url(#a1W)" />
            <text x="840" y="210" textAnchor="middle" fontSize="11" fill="rgba(255,255,180,0.85)">High-Efficiency LED Streetlight</text>
        </svg>
    )
}

function Fig2Svg() {
    return (
        <svg viewBox="0 0 920 680" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            <defs>
                <marker id="a2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#00ff88" /></marker>
                <filter id="gl2"><feGaussianBlur stdDeviation="2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <line x1="20" y1="622" x2="480" y2="622" stroke="rgba(0,255,136,0.5)" strokeWidth="1.5" />
            <text x="160" y="660" textAnchor="middle" fontSize="11" fill="rgba(0,255,136,0.6)">Base Vibrations from Traffic</text>
            <rect x="168" y="586" width="84" height="36" rx="2" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.5)" strokeWidth="1.5" />
            <rect x="158" y="540" width="104" height="22" rx="2" fill="rgba(255,107,53,0.09)" stroke="rgba(255,107,53,0.6)" strokeWidth="1.5" strokeDasharray="5,3" />
            <text x="210" y="554" textAnchor="middle" fontSize="9" fill="rgba(255,107,53,0.9)">Vibration Harvesting Module</text>
            <rect x="196" y="115" width="18" height="455" rx="2" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.75)" strokeWidth="1.8" filter="url(#gl2)" />
            <rect x="168" y="315" width="60" height="56" rx="3" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.5)" strokeWidth="1.4" strokeDasharray="5,3" />
            <text x="198" y="336" textAnchor="middle" fontSize="9">Internal Charging</text>
            <text x="198" y="349" textAnchor="middle" fontSize="9">&amp; Control</text>
            <text x="198" y="362" textAnchor="middle" fontSize="9">Electronics</text>
            <line x1="205" y1="28" x2="205" y2="115" stroke="rgba(0,255,136,0.6)" strokeWidth="1.5" />
            <path d="M205,26 C168,44 168,97 205,113" fill="rgba(0,255,136,0.06)" stroke="rgba(0,255,136,0.9)" strokeWidth="2" filter="url(#gl2)" />
            <path d="M205,26 C242,44 242,97 205,113" fill="rgba(0,255,136,0.06)" stroke="rgba(0,255,136,0.9)" strokeWidth="2" filter="url(#gl2)" />
            <line x1="196" y1="188" x2="96" y2="180" stroke="rgba(0,255,136,0.7)" strokeWidth="2" />
            <g transform="rotate(-9,68,188)"><rect x="26" y="168" width="82" height="44" rx="2" fill="rgba(0,60,200,0.2)" stroke="rgba(0,140,255,0.85)" strokeWidth="1.8" /></g>
            <line x1="214" y1="220" x2="336" y2="220" stroke="rgba(0,255,136,0.7)" strokeWidth="2" />
            <rect x="336" y="208" width="64" height="24" rx="4" fill="rgba(255,255,180,0.1)" stroke="rgba(255,255,180,0.75)" strokeWidth="1.8" />
            <line x1="242" y1="68" x2="314" y2="57" stroke="rgba(0,255,136,0.45)" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#a2)" />
            <text x="318" y="57" fontSize="11" fill="rgba(240,248,242,0.82)">Vertical-Axis Wind Turbine</text>
            <text x="18" y="139" fontSize="11" fill="rgba(240,248,242,0.82)">Solar Panel Assembly</text>
            <line x1="183" y1="186" x2="80" y2="154" stroke="rgba(0,255,136,0.4)" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#a2)" />
            <text x="78" y="148" textAnchor="end" fontSize="11" fill="rgba(240,248,242,0.82)">Tilt Adjustable Bracket</text>
            <line x1="214" y1="280" x2="314" y2="262" stroke="rgba(0,255,136,0.4)" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#a2)" />
            <text x="318" y="259" fontSize="11" fill="rgba(240,248,242,0.82)">Galvanized Steel / Aluminum Pole</text>
            <line x1="168" y1="340" x2="80" y2="340" stroke="rgba(0,255,136,0.4)" strokeWidth="1" strokeDasharray="4,3" />
            <text x="78" y="337" textAnchor="end" fontSize="11" fill="rgba(240,248,242,0.82)">Cable Conduits</text>
            <line x1="214" y1="360" x2="314" y2="360" stroke="rgba(0,255,136,0.4)" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#a2)" />
            <text x="318" y="357" fontSize="11" fill="rgba(240,248,242,0.82)">Internal Charging &amp; Control Electronics</text>
            <rect x="560" y="340" width="320" height="240" rx="6" fill="rgba(255,107,53,0.04)" stroke="rgba(255,107,53,0.5)" strokeWidth="1.5" strokeDasharray="7,4" />
            <text x="720" y="368" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(255,107,53,0.9)">Vibration-Based Energy Harvesting Module</text>
            <rect x="576" y="400" width="140" height="44" rx="4" fill="rgba(255,107,53,0.07)" stroke="rgba(255,107,53,0.55)" strokeWidth="1.3" />
            <text x="646" y="419" textAnchor="middle" fontSize="11" fill="rgba(255,107,53,0.9)">Spring Loaded Mass</text>
            <rect x="576" y="456" width="140" height="42" rx="4" fill="rgba(255,107,53,0.07)" stroke="rgba(255,107,53,0.55)" strokeWidth="1.3" />
            <text x="646" y="473" textAnchor="middle" fontSize="11" fill="rgba(255,107,53,0.9)">Piezoelectric /</text>
            <text x="646" y="489" textAnchor="middle" fontSize="11" fill="rgba(255,107,53,0.9)">Electromagnetic Gen.</text>
            <rect x="576" y="510" width="140" height="36" rx="4" fill="rgba(255,107,53,0.05)" stroke="rgba(255,107,53,0.4)" strokeWidth="1.2" />
            <text x="646" y="533" textAnchor="middle" fontSize="11" fill="rgba(255,107,53,0.9)">Vibrations from Traffic</text>
        </svg>
    )
}

function Fig3Svg() {
    return (
        <svg viewBox="0 0 960 640" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            <defs>
                <marker id="a3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#00ff88" /></marker>
                <marker id="a3Y" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#FFD700" /></marker>
                <marker id="a3B" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#00d4ff" /></marker>
                <marker id="a3W" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="rgba(240,248,242,0.7)" /></marker>
            </defs>
            <rect x="28" y="36" width="238" height="490" rx="6" fill="rgba(0,255,136,0.03)" stroke="rgba(0,255,136,0.35)" strokeWidth="1.5" strokeDasharray="8,5" />
            <text x="147" y="62" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(0,255,136,0.9)">Renewable Power</text>
            <rect x="44" y="74" width="200" height="80" rx="5" fill="rgba(255,215,0,0.07)" stroke="rgba(255,215,0,0.6)" strokeWidth="1.5" />
            <text x="130" y="107" textAnchor="middle" fontSize="12" fontWeight="600" fill="#FFD700">Solar Power Generation</text>
            <line x1="244" y1="114" x2="340" y2="200" stroke="rgba(255,215,0,0.5)" strokeWidth="1.3" markerEnd="url(#a3Y)" />
            <text x="290" y="104" fontSize="11" fill="rgba(255,215,0,0.85)">Sunlight</text>
            <rect x="44" y="176" width="200" height="80" rx="5" fill="rgba(0,212,255,0.07)" stroke="rgba(0,212,255,0.6)" strokeWidth="1.5" />
            <text x="130" y="209" textAnchor="middle" fontSize="12" fontWeight="600" fill="#00d4ff">Wind Power Generation</text>
            <line x1="244" y1="216" x2="340" y2="240" stroke="rgba(0,212,255,0.5)" strokeWidth="1.3" markerEnd="url(#a3B)" />
            <text x="292" y="210" fontSize="11" fill="rgba(0,212,255,0.85)">Wind</text>
            <rect x="44" y="278" width="200" height="80" rx="5" fill="rgba(255,107,53,0.07)" stroke="rgba(255,107,53,0.6)" strokeWidth="1.5" />
            <text x="130" y="311" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ff6b35">Vibration Power</text>
            <text x="130" y="329" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ff6b35">Generation</text>
            <line x1="244" y1="317" x2="344" y2="317" stroke="rgba(0,255,136,0.55)" strokeWidth="1.3" strokeDasharray="4,3" markerEnd="url(#a3)" />
            <text x="252" y="335" fontSize="9.5" fill="rgba(0,255,136,0.8)">→ Hybrid Renewable Power</text>
            <rect x="44" y="388" width="200" height="80" rx="5" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.45)" strokeWidth="1.3" strokeDasharray="5,3" />
            <text x="130" y="414" textAnchor="middle" fontSize="11" fill="rgba(0,255,136,0.9)">Renewable Power</text>
            <text x="130" y="432" textAnchor="middle" fontSize="9.5" fill="rgba(0,255,136,0.7)">Road Vibrations</text>
            <rect x="340" y="170" width="220" height="140" rx="6" fill="rgba(167,139,250,0.07)" stroke="rgba(167,139,250,0.65)" strokeWidth="1.8" />
            <text x="450" y="200" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(167,139,250,0.9)">Central Control Unit</text>
            <text x="450" y="248" textAnchor="middle" fontSize="9.5" fill="rgba(167,139,250,0.7)">Solar, Wind, Vibration, Light Sensors</text>
            <rect x="358" y="408" width="184" height="52" rx="5" fill="rgba(0,200,80,0.08)" stroke="rgba(0,255,136,0.6)" strokeWidth="1.5" />
            <text x="450" y="430" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(0,255,136,0.9)">Rechargeable Battery</text>
            <line x1="450" y1="408" x2="450" y2="310" stroke="rgba(0,255,136,0.65)" strokeWidth="1.5" markerEnd="url(#a3)" />
            <line x1="560" y1="240" x2="690" y2="196" stroke="rgba(240,248,242,0.55)" strokeWidth="1.3" strokeDasharray="4,3" markerEnd="url(#a3W)" />
            <text x="622" y="228" textAnchor="middle" fontSize="9.5" fill="rgba(240,248,242,0.7)">Control Signal</text>
            <g transform="translate(692,28)">
                <rect x="65" y="98" width="10" height="422" rx="1" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.7)" strokeWidth="1.5" />
                <path d="M70,28 C44,42 44,84 70,96" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.85)" strokeWidth="1.8" />
                <path d="M70,28 C96,42 96,84 70,96" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.85)" strokeWidth="1.8" />
                <line x1="65" y1="148" x2="10" y2="143" stroke="rgba(0,255,136,0.65)" strokeWidth="1.5" />
                <g transform="rotate(-8,10,147)"><rect x="-30" y="134" width="52" height="28" rx="2" fill="rgba(0,60,200,0.2)" stroke="rgba(0,140,255,0.8)" strokeWidth="1.5" /></g>
                <line x1="75" y1="168" x2="140" y2="168" stroke="rgba(0,255,136,0.65)" strokeWidth="1.5" />
                <rect x="140" y="158" width="44" height="18" rx="3" fill="rgba(255,255,180,0.1)" stroke="rgba(255,255,180,0.75)" strokeWidth="1.5" />
                <line x1="-40" y1="575" x2="180" y2="575" stroke="rgba(0,255,136,0.4)" strokeWidth="1.2" />
                <text x="70" y="612" textAnchor="middle" fontSize="9.5" fill="rgba(0,255,136,0.6)">Base Vibrations from Traffic</text>
            </g>
            <text x="882" y="210" textAnchor="middle" fontSize="11" fill="rgba(255,255,180,0.85)">High-Efficiency LED Streetlight</text>
        </svg>
    )
}

// ─── Main export ─────────────────────────────────────────────────────────────
import { useState } from 'react'
import DeepDive from './DeepDive'

export default function StaticSections() {
    return (
        <>
            <Advantages />
            <Components />
            <PatentDiagrams />
            <Applications />
            <DeepDive />
            <Footer />
        </>
    )
}
