import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
    "bg-red-500/10", "border-red-500/20", "text-red-300",
    "bg-amber-500/10", "border-amber-500/20", "text-amber-300", "text-amber-200", "bg-amber-500/20",
    "bg-emerald-500/10", "border-emerald-500/20", "text-emerald-300", "text-emerald-200", "bg-emerald-500/20",
    "bg-slate-500/20", "text-slate-200",
    "bg-orange-500/20", "text-orange-300",
  ],
};
export default config;
