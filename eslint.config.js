const { defineConfig } = require('eslint/config')
const expo = require('eslint-config-expo/flat')
module.exports = defineConfig([
  expo,
  {
    files: ['**/*.tsx'],
    rules: { 'react/jsx-no-literals': ['error', { noStrings: true, ignoreProps: true }] },
  },
])
