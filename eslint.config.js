import parser from '@typescript-eslint/parser'
import plugin from '@typescript-eslint/eslint-plugin'

export default {
  files: ['**/*.{ts,tsx}'],
  ignores: ['dist/**', 'node_modules/**'],
  languageOptions: {
    parser,
    parserOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    globals: {
      window: 'readonly',
      document: 'readonly',
    },
  },
  plugins: {
    '@typescript-eslint': plugin,
  },
  rules: {
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['warn'],
  },
}
