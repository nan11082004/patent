import { create } from 'zustand'

export const useSceneStore = create((set) => ({
    currentScene: 'hero',
    sceneProgress: 0,
    solarGlow: 0,
    windSpeed: 0,
    vibrationActive: false,
    batteryLevel: 0,
    ledOn: false,
    timeOfDay: 0,    // 0=day, 1=night

    setScene: (scene, progress = 0) => set({
        currentScene: scene,
        sceneProgress: progress,
        solarGlow: scene === 'solar' ? progress : scene === 'battery' ? 0.3 : 0,
        windSpeed: scene === 'wind' ? progress * 3 : scene === 'battery' ? 1 : 0,
        vibrationActive: scene === 'vibration' || scene === 'battery',
        batteryLevel: scene === 'battery' ? progress : scene === 'night' ? 1 : 0,
        ledOn: scene === 'night' && progress > 0.25,
        timeOfDay: scene === 'night' ? progress : 0,
    }),

    setProgress: (progress) => set((s) => ({
        sceneProgress: progress,
        solarGlow: s.currentScene === 'solar' ? progress : s.solarGlow,
        windSpeed: s.currentScene === 'wind' ? progress * 3 : s.windSpeed,
        batteryLevel: s.currentScene === 'battery' ? progress : s.batteryLevel,
        ledOn: s.currentScene === 'night' && progress > 0.25,
        timeOfDay: s.currentScene === 'night' ? progress : 0,
    })),
}))
