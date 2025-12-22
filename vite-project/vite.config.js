import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
 // vite.config.js
proxy: {
  "/api": {
    target: "https://admin-crm.onrender.com", // yoki http://localhost:7070
    changeOrigin: true,
    secure: false,
    // REWRITE QISMINI SHUNDAY QOLDIRING (replace qilmang)
    rewrite: (path) => path, 
  },
},
    port: 5174,
    host: true,
    cors: true,
  },
});