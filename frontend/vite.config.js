import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/": "http://backend:5000",      // localhost ko backend se replace karein
      "/uploads/": "http://backend:5000",  // yahan par bhi
    },
  },
});
