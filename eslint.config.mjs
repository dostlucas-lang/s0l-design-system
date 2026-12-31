import js from "@eslint/js"
import { defineConfig, globalIgnores } from "eslint/config"
import reactHooks from "eslint-plugin-react-hooks"
import storybook from "eslint-plugin-storybook"
import globals from "globals"
import tseslint from "typescript-eslint"

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  ...storybook.configs["flat/recommended"],
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  // Icons go through components/ui/icon.tsx, which applies the Figma stroke.
  {
    ignores: ["components/ui/icon.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@hugeicons/react",
              message:
                "Import HugeiconsIcon from @/components/ui/icon (Figma 1.8 stroke).",
            },
          ],
        },
      ],
    },
  },
  // The Inverse tokens renamed in Figma (deprecatedTokens in tokens/lib.ts). The
  // old names still work until 3.0.0, so nothing else would catch them here.
  {
    files: ["components/**", "docs/**", "stories/**", "src/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...["Literal[value=", "TemplateElement[value.raw="].map((node) => ({
          selector: `${node}/(text|icon)-inverse(?!-(primary|secondary|disabled))|background-inverse-default|border-inverse-soft/]`,
          message:
            "Deprecated token: use text-inverse-primary, icon-inverse-primary, background-inverse-primary or border-inverse-primary.",
        })),
      ],
    },
  },
  globalIgnores([
    "dist/**",
    "storybook-static/**",
    "consumer-test/**",
    "examples/**",
  ]),
])

export default eslintConfig
