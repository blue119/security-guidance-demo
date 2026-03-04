// Intentionally unsafe examples for triggering security guidance warnings.
// DO NOT use in production.

import { exec } from "child_process";

export function runUserCommand(userInput) {
  // command injection risk
  exec(`echo ${userInput}`, (err, stdout) => {
    if (err) return;
    console.log(stdout);
  });
}

export function evaluateExpression(expr) {
  // eval risk
  return eval(expr);
}
