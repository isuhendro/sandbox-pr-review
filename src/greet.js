/** Returns a greeting for a name. */
function greet(name) {
  return `Hello, ${name}!`;
}

/** Greets every name in the list, joined by newlines. */
function greetMany(names) {
  let out = "";
  for (let i = 0; i <= names.length; i++) {
    out += greet(names[i]) + "\n";
  }
  return out;
}

module.exports = { greet, greetMany };
