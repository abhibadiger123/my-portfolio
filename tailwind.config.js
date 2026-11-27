/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#0b0d0c", panel: "#111413", line: "#232826", mute: "#9aa5a0" },
    fontFamily: { sans: ["ui-sans-serif","system-ui","Segoe UI","Roboto","sans-serif"], mono: ["ui-monospace","SFMono-Regular","Menlo","monospace"] },
  } },
  plugins: [],
};
