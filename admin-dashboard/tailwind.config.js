/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#D4A54A',
                    light: '#E8C875',
                    dark: '#B8903D',
                },
                secondary: {
                    DEFAULT: '#2B5F9E',
                    light: '#4A7FBE',
                    dark: '#1A4373',
                },
                dark: {
                    DEFAULT: '#0a0e1a',
                    secondary: '#0f1419',
                    tertiary: '#1a2332',
                },
                border: 'rgba(212, 165, 74, 0.2)',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'gold': '0 8px 32px rgba(212, 165, 74, 0.3)',
                'gold-lg': '0 16px 48px rgba(212, 165, 74, 0.4)',
            },
        },
    },
    plugins: [],
}
