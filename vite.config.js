import { defineConfig } from 'vite';
import { standardCssModules } from 'vite-plugin-standard-css-modules';
import path from "node:path"

const prod = process.env.NODE_ENV === "production";

export default defineConfig({
  root: "src",
  base: prod ? `/${path.basename(process.cwd())}/` : "/",
  mode: prod ? "production" : "development",
  publicDir: "../public",
  css: { transformer: "lightningcss" },
  plugins: [ standardCssModules() ],
  server: { port: 1234 },
  build: { outDir: "../dist" },
});