import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSceneStore } from './store/sceneStore'
import Navbar from './components/Navbar'
import HUD from './components/HUD'
import SceneDots from './components/SceneDots'
import Scene3D from './components/Scene3D'
import HeroSection from './components/sections/HeroSection'
import EnergySection from './components/sections/EnergySection'
import StaticSections from './components/sections/StaticSections'
import MobileSceneInfo from './components/MobileSceneInfo'

gsap.registerPlugin(ScrollTrigger)

const SCENES = [
    { id: 's-solar', scene: 'solar' },
    { id: 's-wind', scene: 'wind' },
    { id: 's-vibration', scene: 'vibration' },
    { id: 's-battery', scene: 'battery' },
    { id: 's-night', scene: 'night' },
]

export default function App() {
    const setScene = useSceneStore(s => s.setScene)
    const setProgress = useSceneStore(s => s.setProgress)
    const currentScene = useSceneStore(s => s.currentScene)
    const wrapperRef = useRef(null)
    const flashRef = useRef(null)
    const prevSceneRef = useRef('hero')

    // Smooth flash transition when scene changes
    useEffect(() => {
        if (!flashRef.current) return
        if (prevSceneRef.current !== currentScene) {
            prevSceneRef.current = currentScene
            gsap.killTweensOf(flashRef.current)
            gsap.fromTo(flashRef.current,
                { opacity: 0.18 },
                { opacity: 0, duration: 0.55, ease: 'power2.out' }
            )
        }
    }, [currentScene])

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            // Hero
            ScrollTrigger.create({
                trigger: '#s-hero',
                start: 'top top',
                end: 'bottom top',
                onEnter: () => setScene('hero', 0),
                onEnterBack: () => setScene('hero', 1),
            })

            // Energy scenes — update scene + progress as user scrolls
            SCENES.forEach(({ id, scene }) => {
                ScrollTrigger.create({
                    trigger: `#${id}`,
                    start: 'top center',
                    end: 'bottom center',
                    onUpdate: self => { setScene(scene, self.progress); setProgress(self.progress) },
                    onEnterBack: self => { setScene(scene, self.progress); setProgress(self.progress) },
                })
            })

            // Reset to hero when advantages section enters
            ScrollTrigger.create({
                trigger: '#s-advantages',
                start: 'top center',
                onEnter: () => setScene('hero', 0),
            })

            // Scroll-reveal for regular section items
            gsap.utils.toArray('.reveal-item').forEach((el, i) => {
                gsap.set(el, { opacity: 0, y: 28 })
                ScrollTrigger.create({
                    trigger: el,
                    start: 'top 88%',
                    onEnter: () => gsap.to(el, {
                        opacity: 1, y: 0,
                        duration: 0.65,
                        delay: (i % 4) * 0.08,
                        ease: 'power2.out'
                    }),
                })
            })

        }, wrapperRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={wrapperRef} className="relative bg-[#040c09] min-h-screen font-outfit">
            {/* Fixed 3D canvas — full screen background */}
            <div className="fixed inset-0 z-0">
                <Scene3D />
            </div>

            {/* Scene transition flash overlay — sits above 3D, below UI */}
            <div
                ref={flashRef}
                className="fixed inset-0 bg-[#040c09] pointer-events-none"
                style={{ zIndex: 1, opacity: 0 }}
            />

            {/* Fixed UI overlays */}
            <Navbar />
            <HUD />
            <SceneDots />
            <MobileSceneInfo />

            {/* Scrolling content — higher z-index */}
            <div className="relative z-10">
                <section id="s-hero" className="h-screen">
                    <HeroSection />
                </section>

                {/* Cinematic scroll scenes — each 280vh gives smooth scroll room */}
                <section id="s-solar" className="h-[180vh] md:h-[280vh]"><EnergySection scene="solar" /></section>
                <section id="s-wind" className="h-[180vh] md:h-[280vh]"><EnergySection scene="wind" /></section>
                <section id="s-vibration" className="h-[180vh] md:h-[280vh]"><EnergySection scene="vibration" /></section>
                <section id="s-battery" className="h-[180vh] md:h-[280vh]"><EnergySection scene="battery" /></section>
                <section id="s-night" className="h-[180vh] md:h-[280vh]"><EnergySection scene="night" /></section>

                {/* Static sections with solid background so 3D is hidden */}
                <StaticSections />
            </div>
        </div>
    )
}
