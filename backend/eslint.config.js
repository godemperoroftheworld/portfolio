import apostrophe from 'eslint-config-apostrophe';
import configPrettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

export default defineConfig([
  globalIgnores([
    'node_modules/**',
    'apos-build/**',
    'public/**',
    'data/**',
    'app.js',
    'modules/**/index.js',
    'lib/**/*.js',
    'types/**/*.js'
  ]),
  apostrophe,
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.recommended],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off'
    }
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: ['.vue'],
        sourceType: 'module'
      }
    }
  },
  configPrettier
]);
