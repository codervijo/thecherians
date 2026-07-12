// vitest.config.js
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Tests here read source/config files as strings — no DOM needed. Using
    // 'node' avoids a jsdom devDependency (and keeps `make test` green).
    environment: 'node',
    globals: true,
  },
});
