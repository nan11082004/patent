import { useSceneStore } from '../store/sceneStore'

const LABEL = {
    hero: '⚡ Hybrid Streetlight System',
    solar: '☀️ Solar Energy Generation',
    wind: '🌀 Wind Energy Generation',
    vibration: '📳 Vibration Energy Harvesting',
    battery: '🔋 Energy Storage Charging',
    night: '💡 Smart Lighting · AUTO ON',
}

export default function HUD() {
    const scene = useSceneStore(s => s.currentScene)
    const prog = useSceneStore(s => s.sceneProgress)

    return null
}
