/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      colors: {
        accent: "#FB853C",
        accentDark: "#FA680E",
        bgLight100: "#E5E5E5",
        bgLight200: "#F2F2F2",
        bgLight300: "#FFFFFF",
        textLight: "#0D0D0D",
        textMutedLight: "#4D4D4D",
        bgDark100: "#000000",
        bgDark200: "#0D0D0D",
        bgDark300: "#1A1A1A",
        textDark: "#F2F2F2",
        textMutedDark: "#B2B2B2",
        borderDark: "#4D4D4D",
        danger: "#E87A69",
        warning: "#C8C816",
        success: "#37B880",
        info: "#699EF5",
      },
      fontFamily: {
        parkinsans: ["Parkinsans_400Regular"],
        "parkinsans-medium": ["Parkinsans_500Medium"],
        "parkinsans-semiBold": ["Parkinsans_600SemiBold"],
        "parkinsans-bold": ["Parkinsans_700Bold"],
        "parkinsans-extraBold": ["Parkinsans_800ExtraBold"],
      },
      boxShadow: {
        shadow:
          "0px 2px 2px hsla(0, 0%, 0%, 0.07), 0px 4px 4px hsla(0, 0%, 0%, 0.15)",
      },
    },
  },

  plugins: [],
};
