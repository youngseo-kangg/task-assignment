import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import boundaries from "eslint-plugin-boundaries";

// FSD layers, ordered top -> bottom. A layer may only import from layers below it.
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: { boundaries },
    settings: {
      // Resolve the "@/*" TS path alias so boundaries can classify import targets.
      "import/resolver": {
        typescript: { alwaysTryTypes: true },
      },
      "boundaries/include": ["src/**/*"],
      "boundaries/elements": [
        { type: "app", pattern: "src/app/**" },
        { type: "views", pattern: "src/views/**" },
        { type: "widgets", pattern: "src/widgets/**" },
        { type: "features", pattern: "src/features/**" },
        { type: "entities", pattern: "src/entities/**" },
        { type: "shared", pattern: "src/shared/**" },
      ],
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          rules: [
            { from: { type: "app" }, allow: { to: { type: ["views", "widgets", "features", "entities", "shared"] } } },
            { from: { type: "views" }, allow: { to: { type: ["widgets", "features", "entities", "shared"] } } },
            { from: { type: "widgets" }, allow: { to: { type: ["features", "entities", "shared"] } } },
            { from: { type: "features" }, allow: { to: { type: ["entities", "shared"] } } },
            { from: { type: "entities" }, allow: { to: { type: ["shared"] } } },
            { from: { type: "shared" }, allow: { to: { type: ["shared"] } } },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
