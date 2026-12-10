import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const hasHeroVideo = fs.existsSync(
  path.resolve(process.cwd(), "public/videos/hero-loop.mp4")
);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    "import.meta.env.VITE_HAS_HERO_VIDEO": JSON.stringify(hasHeroVideo),
  },
});
