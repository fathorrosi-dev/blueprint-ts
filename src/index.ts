// This file has intentional formatting and linting issues.
// Running `npm run lint:fix` or committing will fix them.

import { anotherFunction } from './example.js';

const MY_CONSTANT = 'hello world'; // Should be single quotes

function greet(name: string, _age: number): string {
  // 'age' is unused
  console.log(MY_CONSTANT);
  const message = `Greetings, ${name}!`;
  return message; // Indentation is wrong
}

export const result = greet('Developer', 25);
anotherFunction();
