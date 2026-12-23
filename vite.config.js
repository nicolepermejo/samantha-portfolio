import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/counter": {
        target: "https://nicpermejo.goatcounter.com",
        changeOrigin: true,
        rewrite: () => "/counter/%2F.svg"
      }
    }
  }
});
