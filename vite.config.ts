import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Source-review build: retain the upstream scaffold without hosting-specific
// deployment, injected environment values or the preview HMR gate.
export default defineConfig({
  nitro: false,
  envDefine: false,
  hmrGate: false,
  tanstackStart: { server: { entry: "server" } },
});
