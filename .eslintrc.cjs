/* eslint-env node */
module.exports = {
  root: true,
  env: { browser: true, es2021: true, node: true },
  parser: 'vue-eslint-parser',
  parserOptions: {
    parser: '@typescript-eslint/parser',
    ecmaVersion: 'latest',
    sourceType: 'module',
    extraFileExtensions: ['.vue'],
  },
  extends: [
    'plugin:vue/vue3-recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:import/recommended',
    'plugin:import/typescript',
    'prettier', // 항상 마지막: Prettier와 충돌 규칙 끄기
  ],
  plugins: ['@typescript-eslint', 'unused-imports'],
  rules: {
    // TypeScript
    '@typescript-eslint/no-unused-vars': 'off', // unused-imports로 대체
    'unused-imports/no-unused-imports': 'warn',
    'unused-imports/no-unused-vars': [
      'warn',
      { args: 'after-used', argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],

    // Vue
    'vue/multi-word-component-names': 'off', // pages 컴포넌트 네이밍 유연성

    // import 순서/정리(선호 시)
    'import/order': [
      'warn',
      {
        groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index', 'object'],
        'newlines-between': 'always',
        alphabetize: { order: 'asc', caseInsensitive: true },
      },
    ],
  },
  settings: {
    'import/resolver': {
      typescript: { project: ['./tsconfig.json'] },
    },
  },
  ignorePatterns: ['.nuxt/**', '.output/**', 'dist/**', 'node_modules/**'],
};
