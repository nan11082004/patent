import { useState, useEffect, useRef } from 'react'

// ─── Data ─────────────────────────────────────────────────────────────────────
const PROBLEMS = [
    { icon: '🔌', title: 'Grid Dependency', desc: 'Traditional streetlights rely 100% on grid electricity. A single grid failure darkens entire highways, campuses, and city blocks — creating safety hazards and economic losses.', color: '#ff4444' },
    { icon: '☁️', title: 'Single-Source Unreliability', desc: 'Solar-only systems fail at night or during cloudy seasons. Wind-only systems stop when winds calm. Neither alone guarantees continuous, all-weather illumination.', color: '#ff8800' },
    { icon: '📉', title: 'Wasted Energy', desc: 'Millions of vehicles pass over roads daily, generating enormous mechanical vibrations. This energy is completely wasted in conventional infrastructure — never harvested, never converted.', color: '#ff6b35' },
    { icon: '💸', title: 'Rising Operating Costs', desc: 'Grid-powered streetlights consume billions of kWh annually. Electricity bills, maintenance costs, and carbon taxes continue rising — an unsustainable model for growing urban infrastructure.', color: '#ffaa00' },
]

const OBJECTIVES = [
    'Combine solar, wind, and vibration energy into one unified hybrid system',
    'Achieve complete independence from the power grid — zero grid dependency',
    'Enable continuous 24/7 LED operation regardless of weather conditions',
    'Automate day/night switching using integrated LDR light sensors',
    'Minimize maintenance requirements through modular, robust design',
    'Maximize energy efficiency with intelligent MPPT charge controllers',
    'Provide scalable, cost-effective infrastructure for smart city deployment',
    'Capture road vibrations through piezoelectric transducers — zero waste energy',
]

const FLOW_STEPS = [
    { id: 'solar', icon: '☀️', label: 'Solar PV Panel', color: '#DAA520', desc: 'Monocrystalline cells absorb sunlight, generate DC current proportional to irradiance' },
    { id: 'wind', icon: '🌀', label: 'VAWT Turbine', color: '#00d4ff', desc: 'Helical blades rotate from any wind direction, generator outputs AC current' },
    { id: 'vib', icon: '⚡', label: 'Vibration Harvester', color: '#ff6b35', desc: 'Piezoelectric elements flex under road vibrations, producing micro-voltage pulses' },
    { id: 'ctrl', icon: '🤖', label: 'Hybrid Controller', color: '#a78bfa', desc: 'MPPT logic conditions, regulates, and merges all three sources intelligently' },
    { id: 'batt', icon: '🔋', label: 'LFP Battery Bank', color: '#00ff88', desc: 'Stores surplus energy; sustains output when generation temporarily drops' },
    { id: 'led', icon: '💡', label: 'LED Streetlight', color: '#ffffaa', desc: 'High-lumen LED array with LDR auto-switch; activates at dusk, dims at low-traffic hours' },
]

const TABS = [
    {
        id: 'solar', icon: '☀️', label: 'Solar System', color: '#DAA520',
        outer: ['Monocrystalline silicon PV panel (200–300W)', 'Anodized aluminum mounting bracket (tilt 15–35°)', 'UV-resistant tempered glass cover', 'Weatherproof junction box', 'Anti-reflection coating layer'],
        inner: ['Bypass diodes (prevent hot-spot heating)', 'Series-connected photovoltaic cells', 'EVA encapsulant film', 'Backsheet polymer insulation', 'Output terminal connectors (MC4 type)'],
        working: `Sunlight photons strike the monocrystalline silicon cells, exciting electrons via the photovoltaic effect. Each cell generates ~0.5V; cells are series-connected to produce 18–36V DC output. A bypass diode across every 20 cells prevents reverse-current shading loss. The tilt bracket is manually adjustable (15–35°) to optimize incidence angle for the installation latitude. Output flows through the junction box into shielded cables routed inside the pole conduit to the hybrid charge controller, where MPPT (Maximum Power Point Tracking) ensures the panel always operates at its peak power curve regardless of temperature or partial shading.`,
    },
    {
        id: 'wind', icon: '🌀', label: 'Wind System', color: '#00d4ff',
        outer: ['Helical VAWT rotor (3 blades, 0.8m diameter)', 'Corrosion-resistant fiberglass blades', 'Stainless steel support struts', 'Top & bottom end plates', 'Guy-wire mounts (for high-wind stability)'],
        inner: ['Permanent magnet AC generator (200–500W)', 'Sealed ball bearings (maintenance-free)', 'Rectifier circuit (AC to DC conversion)', 'Yaw brake resistor (over-speed protection)', 'Internal wiring harness'],
        working: `The VAWT (Vertical-Axis Wind Turbine) uses a helical Darrieus-Savonius hybrid rotor design that accepts wind from any horizontal direction — eliminating yaw control entirely. Three twisted fiberglass blades start rotating at wind speeds as low as 2–3 m/s and reach rated output at 8–10 m/s. Blade rotation drives a direct-drive permanent magnet generator mounted on the central shaft. The generator output is three-phase AC, which is rectified to DC by internal power electronics. A dump resistor across the DC bus acts as a brake under storm conditions (>25 m/s), protecting the rotor from over-speed damage. The DC output is fed through the pole conduit to the hybrid charge controller.`,
    },
    {
        id: 'vibration', icon: '⚡', label: 'Vibration System', color: '#ff6b35',
        outer: ['Sealed module enclosure (IP67, pole-mounted)', 'Spring-loaded inertial mass assembly', 'Vibration isolation brackets', 'Hermetic output cable glands', 'LED status indicator'],
        inner: ['Piezoelectric bimorph cantilever stacks', 'Electromagnetic induction coil (secondary harvester)', 'Bridge rectifier + voltage multiplier', 'Energy buffer supercapacitor (0.1–1F)', 'MPPT micro-controller for harvested source'],
        working: `Every vehicle passing the pole generates mechanical ground vibrations in the 5–80 Hz frequency range. The vibration harvesting module clamps to the pole base and uses a spring-loaded inertial mass: as the pole micro-vibrates, the mass deflects a stack of piezoelectric bimorph cantilever elements. Each flex cycle applies compressive/tensile stress to the piezoelectric crystal, generating a small AC voltage pulse (1–30V peak, micro-ampere range). These pulses are rectified through a full-bridge rectifier and voltage multiplier stage, then stored temporarily in a supercapacitor buffer. A dedicated MPPT micro-controller draws energy from the capacitor at the optimal rate and feeds it into the main DC bus. While the power per vehicle is small (~5–50 mWh), heavy-traffic roads accumulate meaningful supplemental energy over 24 hours.`,
    },
    {
        id: 'control', icon: '🤖', label: 'Control System', color: '#a78bfa',
        outer: ['Weatherproof controller enclosure (IP65)', 'LCD status display (temperature, V, A, SoC)', 'Manual override switch', 'Fuse + surge protection panel', 'RS485 / WiFi communication module'],
        inner: ['Triple-input MPPT charge controller IC', 'LDR ambient light sensor', 'Microcontroller (ARM Cortex-M4, 168 MHz)', 'Temperature compensation circuit', 'Overcharge / deep-discharge protection relay', 'PWM LED dimmer driver'],
        working: `The Hybrid Charge Controller is the brain of the entire system. It continuously samples voltage and current from all three energy sources (solar, wind, vibration) and applies individualized MPPT algorithms to extract maximum available power from each. All three DC outputs are merged onto a common 24V or 48V DC bus. A microcontroller (ARM Cortex-M4) monitors battery State-of-Charge (SoC), ambient light via LDR, and temperature. At dusk (LDR < threshold), the controller switches ON the LED driver. During late-night low-traffic periods, it dims the LED to 40–60% via PWM to conserve battery. It also enforces overcharge cutoff (battery > 100% SoC) and low-voltage disconnect (battery < 20% SoC) to extend battery life. Optional WiFi/RS485 telemetry sends live data to a remote dashboard.`,
    },
    {
        id: 'battery', icon: '🔋', label: 'Battery & Storage', color: '#00ff88',
        outer: ['Fiberglass battery enclosure (pole base compartment)', 'Thermal management ventilation slots', 'BMS display panel', 'Positive/negative bus bars', 'Safety pressure relief valve'],
        inner: ['LFP (LiFePO₄) cell modules — 48V, 50–100Ah', 'Battery Management System (BMS) IC', 'Cell balancing circuits', 'Temperature sensor array (per cell group)', 'Fuse + main contactor relay'],
        working: `The system uses Lithium Iron Phosphate (LFP/LiFePO₄) battery technology — chosen for its superior safety, long cycle life (>3,000 cycles), flat discharge curve, and excellent performance in outdoor temperature extremes (-20°C to +60°C). The battery bank is configured at 48V nominal with 50–100Ah capacity, providing 2.4–4.8 kWh of storage. This reserves enough energy to power the LED streetlight through 2–3 consecutive overcast days with zero generation input. The Battery Management System (BMS) continuously monitors individual cell voltages, temperatures, and current to enforce cell-level balancing, overcharge protection (>3.65V/cell), deep-discharge cutoff (<2.5V/cell), and short-circuit protection. The BMS communicates with the charge controller via UART/CAN bus to coordinate charging and discharging decisions intelligently.`,
    },
]

const ADVANTAGES = [
    { icon: '☀️', title: 'Triple Energy Redundancy', desc: 'Solar + Wind + Vibration ensures at least one source is active at any given moment — day, night, cloudy, or calm.', color: '#DAA520' },
    { icon: '🌍', title: 'Zero Carbon Footprint', desc: '100% renewable energy. No diesel generators, no grid electricity, no CO₂ emissions during operation.', color: '#00ff88' },
    { icon: '🛡️', title: 'All-Weather Reliability', desc: 'Three independent energy pathways eliminate single-point failure. The system continues operating through storms, overcast weeks, and zero-wind periods.', color: '#00d4ff' },
    { icon: '💰', title: 'Zero Operating Cost', desc: 'No monthly electricity bills. Minimal maintenance. ROI achieved within 3–5 years vs. grid-connected alternatives.', color: '#ff6b35' },
    { icon: '🤖', title: 'Smart Automation', desc: 'Automatic day/night switching, adaptive dimming, and remote monitoring via IoT — zero manual intervention required.', color: '#a78bfa' },
    { icon: '🏙️', title: 'Smart City Compatible', desc: 'Modular design scales from a single pole to a city-wide network. RS485/WiFi ready for integration with central control platforms.', color: '#00ff88' },
]

const KEYWORDS = {
    primary: ['Hybrid Renewable Streetlight', 'Wind-Solar Streetlight Pole', 'Vibration Energy Harvesting Pole', 'Smart Renewable Lighting', 'Off-Grid Streetlight System'],
    technical: ['Vertical Axis Wind Turbine (VAWT)', 'Solar PV Module', 'Piezoelectric Energy Harvester', 'Hybrid MPPT Controller', 'LFP Battery Storage', 'LDR Auto-Switch', 'PWM Dimming'],
    applications: ['Smart City Lighting', 'Highway Infrastructure', 'Off-Grid Rural Roads', 'Sustainable Urban Lighting', 'Industrial Zone Lighting', 'Coastal & Bridge Roads'],
}

const FUTURE = [
    { icon: '📡', title: 'IoT Remote Monitoring', color: '#00d4ff', desc: 'Live dashboard showing real-time power generation per source, battery SoC, LED status, weather data, and predictive maintenance alerts — accessible anywhere via smartphone or browser.' },
    { icon: '🧠', title: 'AI Energy Optimization', color: '#a78bfa', desc: 'Machine learning models analyze historical generation patterns, weather forecasts, and traffic density to pre-emptively adjust dimming schedules and charge cycles — maximizing efficiency by up to 30%.' },
    { icon: '🚗', title: 'EV Charging Integration', color: '#ff6b35', desc: 'Excess daytime solar energy redirected to a pole-mounted Type-2 EV charging point. Each pole becomes a micro-charging node, enabling distributed EV infrastructure without grid upgrades.' },
    { icon: '🌧️', title: 'Rainwater Harvesting', color: '#00d4ff', desc: 'A hydrophilic funnel collar around the pole collects rainwater, directing it via internal conduit to underground cisterns. Integration with grey-water reuse systems for irrigation or road-dust suppression.' },
    { icon: '💨', title: 'Air Quality Monitoring', color: '#00ff88', desc: 'Onboard PM2.5, NO₂, CO, and temperature/humidity sensors turn every pole into an urban air quality station. Data feeds city environmental monitoring dashboards.' },
    { icon: '🚦', title: 'Adaptive Traffic Sensing', color: '#DAA520', desc: 'Radar or infrared sensors detect vehicle count and speed. LED brightness auto-adjusts — full brightness when vehicles are present, 30% at zero traffic — cutting energy use by up to 50% at night.' },
    { icon: '🌐', title: 'Smart City Network Hub', color: '#a78bfa', desc: 'Each pole acts as a LoRa / 5G edge node — relaying sensor data, providing public WiFi hotspots, and forming a mesh communication network across the entire urban area.' },
    { icon: '☁️', title: 'Cloud-Based Twin', color: '#00d4ff', desc: 'A digital twin in the cloud mirrors the physical pole in real-time. Engineers simulate failure scenarios, run maintenance projections, and remotely push firmware updates over-the-air.' },
    { icon: '⚙️', title: 'Self-Healing Grid Integration', color: '#00ff88', desc: 'When battery is fully charged and generation exceeds consumption, the surplus can feed back into a local microgrid or V2G (Vehicle-to-Grid) network — turning streetlights into distributed power plants.' },
]

// ─── Sub-components ───────────────────────────────────────────────────────────
function SectionBadge({ children }) {
    return (
        <div className="inline-block bg-[#00ff88]/10 border border-[#00ff88]/25 text-[#00ff88] rounded-full px-4 py-1 text-xs font-bold tracking-widest uppercase mb-4">
            {children}
        </div>
    )
}

function SectionTitle({ children }) {
    return (
        <h2 className="text-[clamp(1.7rem,3vw,2.8rem)] font-black mb-3 leading-tight">
            {children}
        </h2>
    )
}

// ─── 1. Deep Dive Hero ────────────────────────────────────────────────────────
function DeepDiveHero() {
    return (
        <div className="text-center py-20 px-[5%] relative overflow-hidden">
            {/* Decorative glow orbs */}
            <div className="absolute top-10 left-1/4 w-64 h-64 bg-[#00ff88]/04 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#00d4ff]/03 rounded-full blur-3xl pointer-events-none" />
            <SectionBadge>⚙️ Technical Deep Dive · Patent Documentation</SectionBadge>
            <h1 className="text-[clamp(2.2rem,5vw,4rem)] font-black leading-[1.05] mb-5">
                Inside the{' '}
                <span style={{ background: 'linear-gradient(90deg, #00ff88, #00d4ff, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    Innovation
                </span>
            </h1>
            <p className="text-[#8899aa] text-[1.05rem] leading-relaxed max-w-2xl mx-auto mb-6">
                System Architecture, Components, and Working Mechanism of the<br />
                <span className="text-white font-semibold">Hybrid Renewable Streetlight Pole</span>
            </p>
            <div className="flex gap-3 flex-wrap justify-center">
                {['☀️ Solar', '🌀 Wind', '⚡ Vibration', '🔋 Storage', '🤖 Controller', '💡 LED'].map(tag => (
                    <span key={tag} className="text-xs px-3 py-1.5 glass border border-[#00ff88]/15 text-[#8899aa] rounded-full font-medium">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    )
}

// ─── 2. Problem Statement ─────────────────────────────────────────────────────
function ProblemStatement() {
    return (
        <div className="py-16 px-[5%]">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <SectionBadge>❌ The Problem</SectionBadge>
                    <SectionTitle>Why Existing Systems <span className="gradient-text">Fail</span></SectionTitle>
                    <p className="text-[#8899aa] max-w-xl mx-auto">Current street lighting infrastructure is fragile, wasteful, and grid-dependent — fundamentally incompatible with a sustainable smart city future.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {PROBLEMS.map((p, i) => (
                        <div key={p.title} className="reveal-item glass rounded-2xl p-6 border border-white/05 hover:border-white/15 transition-all duration-300 hover:-translate-y-1 group" style={{ borderTopColor: p.color + '33' }}>
                            <div className="text-3xl mb-3">{p.icon}</div>
                            <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: p.color }}>{p.title}</div>
                            <p className="text-[0.82rem] text-[#8899aa] leading-relaxed">{p.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// ─── 3. Objectives ────────────────────────────────────────────────────────────
function Objectives() {
    return (
        <div className="py-16 px-[5%] bg-[#081510]/60">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <SectionBadge>🎯 Objectives</SectionBadge>
                    <SectionTitle>What This Invention <span className="gradient-text">Achieves</span></SectionTitle>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {OBJECTIVES.map((obj, i) => (
                        <div key={i} className="reveal-item flex items-start gap-4 glass rounded-xl p-4 border border-[#00ff88]/08 hover:border-[#00ff88]/25 transition-all duration-200 group">
                            <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#00ff88]/12 border border-[#00ff88]/30 flex items-center justify-center text-[#00ff88] text-xs font-black">
                                {String(i + 1).padStart(2, '0')}
                            </div>
                            <p className="text-[0.88rem] text-[#ccd8cc] leading-relaxed group-hover:text-white transition-colors">{obj}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// ─── 4. Energy Flow ───────────────────────────────────────────────────────────
function EnergyFlow() {
    const [activeNode, setActiveNode] = useState(null)

    return (
        <div className="py-16 px-[5%]">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                    <SectionBadge>⚡ Energy Flow</SectionBadge>
                    <SectionTitle>Working <span className="gradient-text">Principle</span></SectionTitle>
                    <p className="text-[#8899aa] text-sm">Click any node to learn how each stage works</p>
                </div>

                {/* Flow diagram */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
                    {FLOW_STEPS.map((step, i) => (
                        <div key={step.id} className="flex items-center gap-2">
                            <button
                                onClick={() => setActiveNode(activeNode === step.id ? null : step.id)}
                                className="flex flex-col items-center gap-2 p-4 glass rounded-2xl border transition-all duration-200 hover:-translate-y-1 min-w-[100px]"
                                style={{
                                    borderColor: activeNode === step.id ? step.color : step.color + '33',
                                    boxShadow: activeNode === step.id ? `0 0 24px ${step.color}44` : 'none',
                                    background: activeNode === step.id ? `${step.color}10` : undefined,
                                }}
                            >
                                <span className="text-2xl">{step.icon}</span>
                                <span className="text-[0.7rem] font-bold text-center leading-tight" style={{ color: step.color }}>{step.label}</span>
                            </button>
                            {i < FLOW_STEPS.length - 1 && (
                                <div className="flex flex-col items-center gap-0.5 text-[#ffffff20]">
                                    <svg width="28" height="14" viewBox="0 0 28 14">
                                        <line x1="0" y1="7" x2="20" y2="7" stroke={FLOW_STEPS[i + 1].color} strokeWidth="1.5" strokeOpacity="0.5" />
                                        <polyline points="15,3 22,7 15,11" stroke={FLOW_STEPS[i + 1].color} strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Info panel */}
                {activeNode && (() => {
                    const step = FLOW_STEPS.find(s => s.id === activeNode)
                    return (
                        <div className="glass rounded-2xl p-6 border transition-all duration-300 max-w-2xl mx-auto" style={{ borderColor: step.color + '44', boxShadow: `0 0 30px ${step.color}20` }}>
                            <div className="flex items-center gap-3 mb-3">
                                <span className="text-3xl">{step.icon}</span>
                                <div>
                                    <div className="font-bold text-white">{step.label}</div>
                                    <div className="text-xs tracking-widest uppercase" style={{ color: step.color }}>Energy Stage</div>
                                </div>
                            </div>
                            <p className="text-[0.9rem] text-[#aabbaa] leading-relaxed">{step.desc}</p>
                        </div>
                    )
                })()}

                {/* Color key */}
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                    {[{ c: '#DAA520', l: 'Yellow = Solar' }, { c: '#00d4ff', l: 'Blue = Wind' }, { c: '#ff6b35', l: 'Orange = Vibration' }, { c: '#00ff88', l: 'Green = Storage/Control' }].map(({ c, l }) => (
                        <div key={l} className="flex items-center gap-2 text-xs text-[#8899aa]">
                            <div className="w-3 h-3 rounded-full" style={{ background: c }} />
                            {l}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// ─── 5. Component Tabs ────────────────────────────────────────────────────────
function ComponentTabs() {
    const [activeTab, setActiveTab] = useState('solar')
    const tab = TABS.find(t => t.id === activeTab)

    return (
        <div className="py-16 px-[5%] bg-[#081510]/60">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10">
                    <SectionBadge>🔧 Components</SectionBadge>
                    <SectionTitle>Working <span className="gradient-text">Mechanism</span></SectionTitle>
                    <p className="text-[#8899aa]">Select a subsystem to explore its internals</p>
                </div>

                {/* Tab buttons */}
                <div className="flex flex-wrap gap-2 justify-center mb-8">
                    {TABS.map(t => (
                        <button key={t.id} onClick={() => setActiveTab(t.id)}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200"
                            style={{
                                background: activeTab === t.id ? `${t.color}15` : 'transparent',
                                borderColor: activeTab === t.id ? t.color : t.color + '30',
                                color: activeTab === t.id ? t.color : '#8899aa',
                                boxShadow: activeTab === t.id ? `0 0 16px ${t.color}25` : 'none',
                            }}>
                            <span>{t.icon}</span> {t.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                {tab && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                        {/* Outer components */}
                        <div className="glass rounded-2xl p-6 border" style={{ borderColor: tab.color + '30' }}>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full" style={{ background: tab.color }} />
                                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: tab.color }}>Outer Components</span>
                            </div>
                            <ul className="space-y-2.5">
                                {tab.outer.map(item => (
                                    <li key={item} className="flex items-start gap-2.5 text-[0.83rem] text-[#ccd8cc]">
                                        <span className="mt-1 text-xs" style={{ color: tab.color }}>◆</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Inner components */}
                        <div className="glass rounded-2xl p-6 border" style={{ borderColor: tab.color + '30' }}>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: tab.color }} />
                                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: tab.color }}>Inner Components</span>
                            </div>
                            <ul className="space-y-2.5">
                                {tab.inner.map(item => (
                                    <li key={item} className="flex items-start gap-2.5 text-[0.83rem] text-[#ccd8cc]">
                                        <span className="mt-1 text-xs" style={{ color: tab.color }}>◈</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Working explanation */}
                        <div className="glass rounded-2xl p-6 border lg:col-span-1" style={{ borderColor: tab.color + '30' }}>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-xl">{tab.icon}</span>
                                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: tab.color }}>Working Principle</span>
                            </div>
                            <p className="text-[0.83rem] text-[#aabbaa] leading-[1.8]">{tab.working}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

// ─── 6. Advantages ───────────────────────────────────────────────────────────
function Advantages2() {
    return (
        <div className="py-16 px-[5%]">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <SectionBadge>✅ Advantages</SectionBadge>
                    <SectionTitle>Why This Approach <span className="gradient-text">Wins</span></SectionTitle>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {ADVANTAGES.map(adv => (
                        <div key={adv.title} className="reveal-item glass rounded-2xl p-6 border border-white/05 hover:border-white/15 hover:-translate-y-1.5 transition-all duration-300 group">
                            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{adv.icon}</div>
                            <h3 className="font-bold text-sm mb-2" style={{ color: adv.color }}>{adv.title}</h3>
                            <p className="text-[0.83rem] text-[#8899aa] leading-relaxed">{adv.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// ─── 7. Keywords ─────────────────────────────────────────────────────────────
function Keywords() {
    const categories = [
        { label: 'Primary Keywords', data: KEYWORDS.primary, color: '#00ff88' },
        { label: 'Technical Terms', data: KEYWORDS.technical, color: '#00d4ff' },
        { label: 'Applications', data: KEYWORDS.applications, color: '#a78bfa' },
    ]
    return (
        <div className="py-16 px-[5%] bg-[#081510]/60">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <SectionBadge>🏷️ Patent Keywords</SectionBadge>
                    <SectionTitle>Classification & <span className="gradient-text">Keywords</span></SectionTitle>
                </div>
                <div className="space-y-8">
                    {categories.map(cat => (
                        <div key={cat.label}>
                            <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: cat.color }}>{cat.label}</div>
                            <div className="flex flex-wrap gap-2">
                                {cat.data.map(kw => (
                                    <span key={kw}
                                        className="text-xs px-3 py-1.5 rounded-full border font-medium transition-all duration-200 hover:scale-105 cursor-default"
                                        style={{ borderColor: cat.color + '40', color: cat.color, background: cat.color + '0d' }}>
                                        {kw}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// ─── 8. Future Enhancements ───────────────────────────────────────────────────
function FutureEnhancements() {
    return (
        <div className="py-16 px-[5%]">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <SectionBadge>🚀 Future Scope</SectionBadge>
                    <SectionTitle>The Next Generation of <span className="gradient-text">Smart Poles</span></SectionTitle>
                    <p className="text-[#8899aa] max-w-xl mx-auto">Roadmap for evolution beyond the current patent — from standalone smart poles to city-scale intelligent infrastructure networks.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {FUTURE.map((f, i) => (
                        <div key={f.title} className="reveal-item glass rounded-2xl p-6 border border-white/05 hover:-translate-y-1.5 hover:border-white/15 transition-all duration-300 group">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-2xl">{f.icon}</div>
                                <div className="text-[0.7rem] font-bold tracking-widest uppercase" style={{ color: f.color }}>Enhancement {String(i + 1).padStart(2, '0')}</div>
                            </div>
                            <h3 className="font-bold text-sm text-white mb-2">{f.title}</h3>
                            <p className="text-[0.82rem] text-[#8899aa] leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function DeepDive() {
    return (
        <section id="s-deepdive" className="relative z-10 bg-[#040c09] border-t-2 border-[#00ff88]/15">
            <DeepDiveHero />
            <div className="border-t border-[#00ff88]/08"><ProblemStatement /></div>
            <div className="border-t border-[#00ff88]/08"><Objectives /></div>
            <div className="border-t border-[#00ff88]/08"><EnergyFlow /></div>
            <div className="border-t border-[#00ff88]/08"><ComponentTabs /></div>
            <div className="border-t border-[#00ff88]/08"><Advantages2 /></div>
            <div className="border-t border-[#00ff88]/08"><Keywords /></div>
            <div className="border-t border-[#00ff88]/08"><FutureEnhancements /></div>
        </section>
    )
}
