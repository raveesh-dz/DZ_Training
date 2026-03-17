module.exports = {
  root: true,
  env: {
    es2021: true,
    node: true,
  },
  plugins: ['googleappsscript'],
  extends: ['eslint:recommended', 'prettier'],
  ignorePatterns: ['node_modules/', 'dist/', 'build/'],
  overrides: [
    {
      files: ['*.gs', '*.js'],
      env: { browser: false },
      parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'script',
      },
      globals: {
        // Apps Script globals (for linting only)
        SpreadsheetApp: 'readonly',
        ContentService: 'readonly',
        HtmlService: 'readonly',
      },
    },
  ],
  rules: {
    'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
  },
};

