// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Build estático para o GitHub Pages (workflow .github/workflows/pages.yml).
// O site fica em https://<usuário>.github.io/equilibrium-maker/, então tudo
// precisa do prefixo do repositório. Fora desse build nada muda.
const BASE_PAGES = process.env["GITHUB_PAGES_BASE"];

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(BASE_PAGES
      ? {
          router: { basepath: BASE_PAGES },
          spa: { enabled: true },
          prerender: { enabled: true, crawlLinks: true },
        }
      : {}),
  },
  ...(BASE_PAGES ? { vite: { base: `${BASE_PAGES}/` } } : {}),
});
