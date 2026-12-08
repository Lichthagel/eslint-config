import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    typecheck: {
      enabled: true,
      // Run the JS entry directly to avoid Windows failing through pnpm's .cmd shim.
      checker: "node_modules/@typescript/native/bin/tsc",
    },
  },
});
