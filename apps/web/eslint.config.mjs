/**
 * ESLint 9 flat configuration scaffold for apps/web.
 * TODO: Install and extend eslint-config-next / @typescript-eslint rules during Phase 0 bootstrap.
 */
export default [
  {
    ignores: ['.next/**', 'node_modules/**', 'dist/**', 'coverage/**'],
  },
  {
    rules: {
      'no-unused-vars': 'warn',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
];
