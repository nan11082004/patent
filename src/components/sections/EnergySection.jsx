// EnergySection — no info card overlay for any scene.
// Each section still occupies 280vh so ScrollTrigger timings are unchanged.
// The 3D model + ZonePanel diagram labels (in Scene3D) communicate all info.

export default function EnergySection() {
    return <div className="sticky top-0 h-screen pointer-events-none" />
}
