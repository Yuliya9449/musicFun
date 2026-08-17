import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'node_modules', 'package.json', 'pnpm-lock.yaml']),
  {
    files: ['**/*.{js,jsx,ts,tsx,mjs,cjs}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      'no-console': ['error', { allow: ['warn', 'error', 'info'] }], // Предупреждать о console.log, но разрешить warn и error
      'no-debugger': 'error', // предупреждение о debugger
      'no-useless-assignment': 'warn', // предупреждение о бесполезном присваивании
      'no-unused-vars': 'off', // Отключаем базовое правило (неиспользуемые переменные)
      '@typescript-eslint/no-unused-vars': [
        // и включаем здесь
        'warn',
        {
          argsIgnorePattern: '^_', // Игнорировать параметры, начинающиеся с _
          varsIgnorePattern: '^_', // Игнорировать переменные, начинающиеся с _
          caughtErrorsIgnorePattern: '^_', // Игнорировать ошибки в catch, начинающиеся с _
          destructuredArrayIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-explicit-any': 'warn', // any запрещён
      'object-shorthand': ['warn', 'always'], // { name: name } → { name }
      eqeqeq: ['error', 'always'], // === вместо ==
      'spaced-comment': ['warn', 'always'], // // text (с пробелом)
      'no-duplicate-imports': 'warn',
      'max-lines': ['warn', { max: 80, skipComments: true }], // Файл не больше 80 строк
    },
  },
])
