import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF7F2",
        sand: "#EFE9DF",
        stone: "#DCD4C6",
        taupe: "#A79B87",
        umber: "#6E6052",
        charcoal: "#26221D",
        // Dark cinematic base, warmed to match the studio footage
        night: "#15100D",
        coal: "#1D1713",
        // Blush plaster accent sampled from the studio walls
        plaster: "#C9A088",
        // Deeper wall tone for accent text on light surfaces
        clay: "#8F5A44",
        // A stúdió mályva falszíne (lounge), másodlagos atmoszféra-tint
        malyva: "#A6767C",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "1400px",
      },
    },
  },
  plugins: [],
};

export default config;
