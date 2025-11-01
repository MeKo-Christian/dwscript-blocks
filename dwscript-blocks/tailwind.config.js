/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		extend: {
			colors: {
				// Background gradients
				bg: {
					start: '#E8EAF0',
					mid: '#F4F5F9',
					end: '#FAFBFF',
				},
				// Surface glass
				surface: {
					light: 'rgba(255, 255, 255, 0.4)',
					emphasized: 'rgba(255, 255, 255, 0.5)',
					subtle: 'rgba(255, 255, 255, 0.35)',
					dark: 'rgba(30, 30, 30, 0.5)',
				},
				// Text colors
				text: {
					primary: '#1D1D1F',
					secondary: '#86868B',
					'on-accent': '#FFFFFF',
					code: '#1F2937',
				},
				// Primary accent
				primary: {
					50: '#E5F2FF',
					100: '#CCE5FF',
					500: '#007AFF',
					600: '#0051D5',
					900: '#003D99',
					DEFAULT: '#007AFF',
					foreground: '#FFFFFF',
				},
				// Block category colors
				block: {
					events: '#8B5CF6',      // Purple
					variables: '#F97316',   // Orange
					control: '#EAB308',     // Yellow
					functions: '#3B82F6',   // Blue
					operators: '#10B981',   // Green
					classes: '#EC4899',     // Pink
					arrays: '#14B8A6',      // Teal
					wasm: '#EF4444',        // Red
				},
				// Semantic colors
				success: {
					50: '#D1FAE5',
					500: '#10B981',
					DEFAULT: '#10B981',
				},
				error: {
					50: '#FEE2E2',
					500: '#EF4444',
					DEFAULT: '#EF4444',
				},
				warning: {
					500: '#F59E0B',
					DEFAULT: '#F59E0B',
				},
				info: {
					500: '#3B82F6',
					DEFAULT: '#3B82F6',
				},
			},
			fontFamily: {
				sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
				heading: ['Poppins', 'Inter', 'sans-serif'],
				code: ['Fira Code', 'Monaco', 'Consolas', 'monospace'],
			},
			fontSize: {
				'3xl': ['48px', '1.2'],
				'2xl': ['32px', '1.3'],
				'xl': ['24px', '1.4'],
				'lg': ['18px', '1.5'],
				'base': ['16px', '1.5'],
				'sm': ['14px', '1.5'],
				'xs': ['12px', '1.4'],
				'code': ['14px', '1.6'],
			},
			spacing: {
				'1': '8px',
				'2': '16px',
				'3': '24px',
				'4': '32px',
				'6': '48px',
				'8': '64px',
				'12': '96px',
			},
			borderRadius: {
				sm: '8px',
				md: '12px',
				lg: '16px',
				xl: '20px',
				'2xl': '24px',
				full: '9999px',
			},
			boxShadow: {
				'glass-card': '0 8px 32px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
				'glass-floating': '0 12px 40px rgba(0, 0, 0, 0.12), 0 6px 20px rgba(0, 0, 0, 0.06)',
				'glass-inset': 'inset 0 1px 2px rgba(255, 255, 255, 0.3)',
				'button': '0 4px 12px rgba(0, 122, 255, 0.3)',
			},
			backdropBlur: {
				standard: '20px',
				emphasized: '40px',
				subtle: '10px',
			},
			transitionDuration: {
				fast: '150ms',
				standard: '300ms',
				smooth: '400ms',
			},
			transitionTimingFunction: {
				default: 'ease-out',
				smooth: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
				spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}
