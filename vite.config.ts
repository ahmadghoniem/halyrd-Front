import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { resolve } from "path"
import { fileURLToPath } from "url"
import { defineConfig } from "vite"

const __dirname = resolve(fileURLToPath(import.meta.url), "..")

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src")
    }
  },
  build: {
    assetsInlineLimit: 0,
    outDir: "dist"
  }
})
