import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { ink: '#0b1220', muted: '#64748b', line: '#e2e8f0', accent: '#16a34a' } } },
  plugins: []
};
export default config;
