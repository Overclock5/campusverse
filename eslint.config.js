import js from '@eslint/js'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'

export default [
  { ignores: ['dist', 'coverage', '.cache', 'playwright-report', 'test-results'] },
  js.configs.recommended,
  {
    rules: {
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'no-unused-vars': ['error', { ignoreRestSiblings: true, argsIgnorePattern: '^(req|next)$' }],
    },
  },
  {
    files: ['server/**/*.js', 'tests/**/*.{js,jsx}', '*.config.js'],
    languageOptions: { globals: globals.node },
  },
  { files: ['tests/e2e/**'], languageOptions: { globals: globals.browser } },
  {
    files: ['src/**/*.{js,jsx}', 'tests/web/**/*.{js,jsx}'],
    ...react.configs.flat.recommended,
    languageOptions: {
      ...react.configs.flat.recommended.languageOptions,
      globals: globals.browser,
    },
    settings: { react: { version: '19' } },
  },
  { files: ['src/**/*.{js,jsx}'], ...jsxA11y.flatConfigs.strict },
  {
    files: ['src/**/*.{js,jsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/no-unknown-property': ['error', { ignore: ['closedby'] }], // new HTML attribute of <dialog>
    },
  },
  {
    files: ['tests/web/**'],
    rules: { 'react/react-in-jsx-scope': 'off', 'react/prop-types': 'off' },
  },
]
