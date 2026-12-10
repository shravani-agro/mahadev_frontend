// Standard TanStack Start + React + Tailwind configuration.
// Keep this plugin list in this order: the router plugin must run before the React plugin.
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      // Use src/server.ts as the SSR entry.
      server: { entry: "server" },
    }),
    // Netlify adapter: emits the server function and routes for Netlify builds.
    // Its edge-functions dev emulation is off, because this app does not use edge
    // functions and that emulator fails on Windows.
    netlify({ dev: { edgeFunctions: { enabled: false } } }),
    viteReact(),
  ],
});
