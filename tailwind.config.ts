import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        dark: '#0B0B0B',
        'dark-card': '#111111',
        'dark-subtle': '#171717',
        'dark-hover': '#2a2a2a',
        'dark-border': '#1f1f1f',
        accent: {
          DEFAULT: '#34D399',
          hover: '#2fb885',
        },
        'text-primary': '#F5F5F5',
        'text-muted': '#888888',
        border: '#1f1f1f',
        input: '#1f1f1f',
        ring: '#34D399',
        background: '#0B0B0B',
        foreground: '#F5F5F5',
        primary: {
          DEFAULT: '#34D399',
          foreground: '#000000',
        },
        secondary: {
          DEFAULT: '#171717',
          foreground: '#F5F5F5',
        },
        muted: {
          DEFAULT: '#171717',
          foreground: '#888888',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#F5F5F5',
        },
        popover: {
          DEFAULT: '#111111',
          foreground: '#F5F5F5',
        },
        card: {
          DEFAULT: '#111111',
          foreground: '#F5F5F5',
        },
      },
      fontFamily: {
        heading: ['Bricolage Grotesque', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
        lg: '14px',
        md: '10px',
        sm: '6px',
      },
      boxShadow: {
        depth: '0 0 0 1px rgba(255,255,255,0.03), 0 2px 4px rgba(0,0,0,0.2), 0 12px 24px rgba(0,0,0,0.4)',
        'mint-glow': '0 0 20px rgba(52,211,153,0.1)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
