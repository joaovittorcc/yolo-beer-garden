// Paleta/tipografia/tokens extraídos de
// stitch-export/.../electric_botanical/DESIGN.md ("Electric Botanical" —
// dark mode neon-orgânico). Cores idênticas às embutidas nos 3 pares de
// telas (home, cardápio, agenda de DJs) do export, então são a fonte
// confiável. O borderRadius abaixo segue o que o DESIGN.md declara
// explicitamente (seção "Shapes" / front-matter `rounded`) — as telas HTML
// do export embutiram uma escala de borderRadius diferente (e sem "sm"/"md"),
// aparentemente um bug do exportador do Stitch; ficamos com a escala
// documentada no DESIGN.md por ser a fonte de verdade do design system.
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface": "#131313",
        "surface-dim": "#131313",
        "surface-bright": "#393939",
        "surface-container-lowest": "#0e0e0e",
        "surface-container-low": "#1c1b1b",
        "surface-container": "#201f1f",
        "surface-container-high": "#2a2a2a",
        "surface-container-highest": "#353534",
        "on-surface": "#e5e2e1",
        "on-surface-variant": "#c4c9ac",
        "inverse-surface": "#e5e2e1",
        "inverse-on-surface": "#313030",
        "outline": "#8e9379",
        "outline-variant": "#444933",
        "surface-tint": "#abd600",
        "primary": "#ffffff",
        "on-primary": "#283500",
        "primary-container": "#c3f400",
        "on-primary-container": "#556d00",
        "inverse-primary": "#506600",
        "secondary": "#ffb59a",
        "on-secondary": "#5a1b00",
        "secondary-container": "#ff5e07",
        "on-secondary-container": "#531900",
        "tertiary": "#ffffff",
        "on-tertiary": "#173627",
        "tertiary-container": "#c7ebd4",
        "on-tertiary-container": "#4b6b59",
        "error": "#ffb4ab",
        "on-error": "#690005",
        "error-container": "#93000a",
        "on-error-container": "#ffdad6",
        "primary-fixed": "#c3f400",
        "primary-fixed-dim": "#abd600",
        "on-primary-fixed": "#161e00",
        "on-primary-fixed-variant": "#3c4d00",
        "secondary-fixed": "#ffdbce",
        "secondary-fixed-dim": "#ffb59a",
        "on-secondary-fixed": "#370e00",
        "on-secondary-fixed-variant": "#802a00",
        "tertiary-fixed": "#c7ebd4",
        "tertiary-fixed-dim": "#accfb8",
        "on-tertiary-fixed": "#012113",
        "on-tertiary-fixed-variant": "#2e4d3c",
        "background": "#131313",
        "on-background": "#e5e2e1",
        "surface-variant": "#353534"
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px"
      },
      maxWidth: {
        "container-max": "1200px"
      },
      spacing: {
        "base": "8px",
        "gutter": "24px",
        "margin-mobile": "16px",
        "margin-desktop": "64px",
        "container-max": "1200px"
      },
      fontFamily: {
        "display-lg": ["Montserrat", "sans-serif"],
        "headline-lg": ["Montserrat", "sans-serif"],
        "headline-lg-mobile": ["Montserrat", "sans-serif"],
        "menu-item": ["Hanken Grotesk", "sans-serif"],
        "body-md": ["Hanken Grotesk", "sans-serif"],
        "label-sm": ["Archivo Narrow", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["64px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "900" }],
        "headline-lg": ["40px", { lineHeight: "1.2", fontWeight: "800" }],
        "headline-lg-mobile": ["32px", { lineHeight: "1.2", fontWeight: "800" }],
        "menu-item": ["18px", { lineHeight: "1.5", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "1", letterSpacing: "0.05em", fontWeight: "700" }]
      }
    }
  },
  plugins: []
};
