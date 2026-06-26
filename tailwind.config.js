/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface-container-lowest": "#0a0f12",
        "surface-bright": "#353a3d",
        "on-tertiary": "#283044",
        "tertiary-fixed": "#dae2fd",
        "secondary-fixed": "#f0dbff",
        "error-container": "#93000a",
        "primary-fixed-dim": "#2fd9f4",
        "on-secondary-fixed-variant": "#6800b4",
        "on-tertiary-fixed-variant": "#3f465c",
        "on-secondary-container": "#dfbcff",
        "surface": "#0f1417",
        "outline": "#859397",
        "inverse-on-surface": "#2c3134",
        "on-secondary": "#490080",
        "surface-container-highest": "#313539",
        "surface-variant": "#313539",
        "on-primary-fixed-variant": "#004e5a",
        "surface-tint": "#2fd9f4",
        "primary-container": "#22d3ee",
        "on-error-container": "#ffdad6",
        "on-primary-container": "#005763",
        "on-primary-fixed": "#001f25",
        "primary": "#8aebff",
        "on-primary": "#00363e",
        "secondary": "#ddb8ff",
        "outline-variant": "#3c494c",
        "on-background": "#dfe3e7",
        "on-error": "#690005",
        "tertiary-fixed-dim": "#bec6e0",
        "tertiary": "#d5dcf6",
        "on-tertiary-container": "#474e64",
        "surface-container-low": "#171c1f",
        "surface-container-high": "#262b2e",
        "on-surface": "#dfe3e7",
        "surface-dim": "#0f1417",
        "tertiary-container": "#b9c0da",
        "primary-fixed": "#a2eeff",
        "inverse-primary": "#006877",
        "secondary-fixed-dim": "#ddb8ff",
        "surface-container": "#1b2023",
        "background": "#0f1417",
        "secondary-container": "#7c03d3",
        "error": "#ffb4ab",
        "inverse-surface": "#dfe3e7",
        "on-secondary-fixed": "#2c0051",
        "on-tertiary-fixed": "#131b2e",
        "on-surface-variant": "#bbc9cd"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        md: "1.5rem",
        gutter: "24px",
        xs: "0.5rem",
        base: "4px",
        sm: "1rem",
        "container-max": "1280px",
        lg: "2.5rem",
        xl: "4rem"
      },
      fontFamily: {
        "headline-xl": ["beVietnamPro", "sans-serif"],
        "label-sm": ["beVietnamPro", "sans-serif"],
        "body-lg": ["beVietnamPro", "sans-serif"],
        "title-md": ["beVietnamPro", "sans-serif"],
        "headline-lg-mobile": ["beVietnamPro", "sans-serif"],
        "body-md": ["beVietnamPro", "sans-serif"],
        "headline-lg": ["beVietnamPro", "sans-serif"]
      },
      fontSize: {
        "headline-xl": ["40px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "800" }],
        "label-sm": ["14px", { lineHeight: "20px", fontWeight: "500" }],
        "body-lg": ["18px", { lineHeight: "30px", fontWeight: "400" }],
        "title-md": ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "headline-lg-mobile": ["24px", { lineHeight: "32px", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "26px", fontWeight: "400" }],
        "headline-lg": ["32px", { lineHeight: "44px", fontWeight: "700" }]
      }
    }
  },
  darkMode: "class",
  plugins: []
}
