module.exports = {
  // Format and lint all staged TypeScript and JavaScript files
  '*.{js,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],

  // Format only for other file types
  '*.{json,md,yml,yaml,html,css}': ['prettier --write'],
};
