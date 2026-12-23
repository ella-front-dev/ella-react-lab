/* eslint-disable no-undef */
module.exports = {
  extends: ['next/core-web-vitals', 'next/typescript'],
  rules: {
    'react/no-children-prop': 'warn',
    'react/jsx-key': 'warn',
    'react/no-unescaped-entities': 'warn',
    'react/prop-types': 'warn',
    '@typescript-eslint/no-unused-expressions': 'warn',
    '@typescript-eslint/no-empty-object-type': 'off'
  }
};
