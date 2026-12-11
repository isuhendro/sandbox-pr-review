/** Returns a farewell for a name. */
function farewell(name) {
  if (!name) return 'Goodbye!';
  return `Goodbye, ${name}!`;
}

module.exports = { farewell };
