/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      colors: {
        accent: "#FB853C",
        accentDark: "#FA680E",
        tint: "#FFF7ED",
        lightMode: "#F5F5F4",
        text: "#292524",
        nt100: "#F5F5F4",
        nt200: "#E7E5E4",
        nt300: "#D6D3D1",
        nt400: "#A8A29E",
        nt500: "#78716C",
      },
      fontFamily: {
        parkinsans: ["Parkinsans_400Regular"],
        "parkinsans-medium": ["Parkinsans_500Medium"],
        "parkinsans-semiBold": ["Parkinsans_600SemiBold"],
        "parkinsans-bold": ["Parkinsans_700Bold"],
        "parkinsans-extraBold": ["Parkinsans_800ExtraBold"],
      },
    },
  },

  plugins: [],
};
