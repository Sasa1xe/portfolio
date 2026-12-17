import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" = works on Netlify, Vercel, GitHub Pages (any sub-path), or any static host
export default defineConfig({
  plugins: [react()],
  base: "./",
});
