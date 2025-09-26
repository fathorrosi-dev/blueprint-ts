// .prettierrc.js

/** @type {import("prettier").Config} */
module.exports = {
  // The width of a line before it gets wrapped.
  printWidth: 100,

  // The number of spaces per indentation-level.
  tabWidth: 2,

  // Indent lines with spaces instead of tabs.
  useTabs: false,

  // Print semicolons at the ends of statements.
  semi: true,

  // Use single quotes instead of double quotes.
  singleQuote: true,

  // Use single quotes for JSX attributes.
  jsxSingleQuote: true,

  // Print trailing commas where valid in ES5 (objects, arrays, etc.).
  trailingComma: 'all',

  // Print spaces between brackets in object literals.
  bracketSpacing: true,

  // Put the `>` of a multi-line HTML (HTML, JSX, Vue, Angular) element
  // at the end of the last line instead of being alone on the next line.
  bracketSameLine: false,

  // Include parentheses around a sole arrow function parameter.
  arrowParens: 'always',

  // Maintain line endings (CRLF vs LF).
  endOfLine: 'lf',
};
