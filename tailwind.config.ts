/** @type {import('tailwindcss').Config} */
export default {
  prefix: "tw-",
  screens: {
    xs: 0,
    sm: 480,
    md: 960,
    lg: 1280,
    xl: 1920,
  },
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          1: "#0C0D13",
          2: "#18191F",
        },
        green: "#8ad603",
        red: "#FF0400",
        yellow: "#F4D56F",
        white: "#FFFFFF",
        gray: "#8A8A8A",
        muted: "#918b85",
      },
      boxShadow: {
        "drop-shadow": "0px 4px 36px 0px #00000040",
      },
      fontSize: {
        11: ["1.1em", { fontWeight: 500, lineHeight: "1em" }],
        12: ["12px", { fontWeight: 500, lineHeight: "1" }],
        14: ["14px", { fontWeight: 600, lineHeight: "18px" }],
        16: ["1.6em", { fontWeight: 700, lineHeight: "2.7em" }],
        19: ["19px", { fontWeight: 600, lineHeight: "22.8px" }],
        20: [
          "20.59px",
          { fontWeight: 400, lineHeight: "28.83px", letterSpacing: "-0.02px" },
        ],
        36: ["36px", { fontWeight: 600, lineHeight: "70.76px" }],
        38: ["38px", { fontWeight: 600, lineHeight: "45.6px" }],
        48: ["48px", { fontWeight: 600, lineHeight: "57.6px" }],
        "12/regular": ["12px", { fontWeight: 400, lineHeight: "18px" }],
        "14/regular": ["14px", { fontWeight: 600, lineHeight: "16.8px" }],
        "16/regular": ["16px", { fontWeight: 400, lineHeight: "19.2px" }],
        "20/regular": ["20px", { fontWeight: 700, lineHeight: "45.7px" }],
        "36/regular": ["36px", { fontWeight: 600, lineHeight: "43.2px" }],
      },
    },
  },
  plugins: [],
};
