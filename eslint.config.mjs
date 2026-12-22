import react from '@eslint-react/eslint-plugin'
import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import globals from 'globals'

export default defineConfig({
  files: ['**/*.{js,jsx}'],
  extends: [js.configs.recommended, react.configs.recommended],
  languageOptions: {
    parserOptions: { ecmaFeatures: { jsx: true } },
    globals: { ...globals.browser, ...globals.node },
  },
})
