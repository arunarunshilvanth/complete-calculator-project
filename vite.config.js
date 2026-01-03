import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/complete-calculator-project/",
  plugins: [react()],
});
