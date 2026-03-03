import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Replace 'cookiebot-spa-test' with your GitHub repo name
export default defineConfig({
  plugins: [react()],
  base: "/cookiebot-spa-test/",
});