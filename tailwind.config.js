/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ["class"],
	content: [
		"./index.html",
		"./src/**/*.{js,ts,jsx,tsx}",
		"./node_modules/@shadcn/ui/**/*.js",
	],
	theme: {
		extend: {
			fontFamily: {
				YekanBakh: ['YekanBakh', 'sans-serif'],
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			colors: {
				background: '#f7f5ff',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				primary: {
					DEFAULT: "#2ebf70",
					50: "#e9f9f1",
					100: "#c9f1df",
					200: "#9fe4c8",
					300: "#6dd7ac",
					400: "#42c98f",
					500: "#2ebf70",
					600: "#24a65f",
					700: "#1c814a",
					800: "#16653c",
					900: "#0f472b",
				},
				secondary: {
					DEFAULT: '#ff6b6b',
					50: '#ffe5e5',
					100: '#ffc6c6',
					200: '#ffa3a3',
					300: '#ff8080',
					400: '#ff6666',
					500: '#ff6b6b',
					600: '#ff4d4d',
					700: '#e63c3c',
					800: '#b32f2f',
					900: '#801f1f',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				}
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
}
