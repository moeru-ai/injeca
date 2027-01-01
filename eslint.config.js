import perfectionist from 'eslint-plugin-perfectionist'

import { defineConfig } from '@moeru/eslint-config'

export default defineConfig(
  {
    masknet: false,
    preferArrow: false,
    perfectionist: false,
    sonarjs: false,
    sortPackageJsonScripts: false,
    // Preserve syntax-only linting from beta.20. Type checking runs separately.
    typescript: { tsconfigPath: '' },
  },
  {
    ignores: [
      'cspell.config.yaml',
      'cspell.config.yml',
      'skills/injeca/SKILL.md',
      // The reference notes keep pseudo-code signatures that do not parse as TypeScript.
      'docs/ai/references/**/*.md',
    ],
  },
  {
    rules: {
      'antfu/import-dedupe': 'error',
      // TODO: remove this
      'depend/ban-dependencies': 'warn',
      'import/order': 'off',
      'no-console': [
        'error',
        {
          allow: ['warn', 'error', 'info'],
        },
      ],
      'style/padding-line-between-statements': 'error',
      'yaml/plain-scalar': 'off',
    },
  },
  {
    ignores: [
      '**/*.md',
    ],
    plugins: {
      perfectionist,
    },
    rules: {
      'perfectionist/sort-imports': [
        'error',
        {
          groups: [
            'type-builtin',
            'type-import',
            'type-internal',
            ['type-parent', 'type-sibling', 'type-index'],
            'default-value-builtin',
            'named-value-builtin',
            'value-builtin',
            'default-value-external',
            'named-value-external',
            'value-external',
            'default-value-internal',
            'named-value-internal',
            'value-internal',
            ['default-value-parent', 'default-value-sibling', 'default-value-index'],
            ['named-value-parent', 'named-value-sibling', 'named-value-index'],
            ['wildcard-value-parent', 'wildcard-value-sibling', 'wildcard-value-index'],
            ['value-parent', 'value-sibling', 'value-index'],
            'side-effect',
            'style',
          ],
          newlinesBetween: 1,
        },
      ],
    },
  },
)
