import { useSceneStore } from '../store/sceneStore'

const DOTS = ['hero', 'solar', 'wind', 'vibration', 'battery', 'night']
const TARGETS = ['#s-hero', '#s-solar', '#s-wind', '#s-vibration', '#s-battery', '#s-night']

export default function SceneDots() {
    const scene = useSceneStore(s => s.currentScene)

    return (
        <div className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-50 flex-col gap-2.5">
            {DOTS.map((d, i) => (
                <button
                    key={d}
                    onClick={() => document.querySelector(TARGETS[i])?.scrollIntoView({ behavior: 'smooth' })}
                    title={d}
                    className={`w-2 h-2 rounded-full border transition-all duration-300 ${scene === d
                        ? 'bg-[#00ff88] border-[#00ff88] scale-125 shadow-[0_0_8px_rgba(0,255,136,0.8)]'
                        : 'bg-transparent border-[#00ff88]/35 hover:border-[#00ff88]/70'
                        }`}
                />
            ))}
        </div>
    )
}
