/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                green: {
                    400: '#00ff88',
                    500: '#00cc6a',
                    900: '#003322',
                },
                dark: {
                    DEFAULT: '#040c09',
                    2: '#081510',
                    3: '#0c1e14',
                },
                neon: {
                    green: '#00ff88',
                    blue: '#00d4ff',
                    yellow: '#FFD700',
                    orange: '#ff6b35',
                    purple: '#a78bfa',
                },
            },
            fontFamily: {
                outfit: ['Outfit', 'sans-serif'],
                space: ['"Space Grotesk"', 'sans-serif'],
            },
            animation: {
                'spin-slow': 'spin 8s linear infinite',
                'pulse-slow': 'pulse 3s ease-in-out infinite',
                'float': 'float 4s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
        },
    },
    plugins: [],
}
