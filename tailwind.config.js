// tailwind.config.js
module.exports = {
    content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                chalk: '#FBFBFA',
                ink: {
                    DEFAULT: '#18181A',
                    muted: '#71717A',
                    border: '#E4E4E7'
                },
                accent: '#D45B34', // Burnt Terracotta
            },
            fontFamily: {
                sans: ['var(--font-geist-sans)', 'sans-serif'],
                mono: ['var(--font-geist-mono)', 'monospace'],
            }
        },
    },
    plugins: [],
}