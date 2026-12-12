/** Returns the initials of a full name, e.g. "Ada Lovelace" -> "AL". */
function initials(fullName) {
  const parts = fullName.split(" ");
  let out = "";
  for (let i = 0; i <= parts.length; i++) {
    out += parts[i][0].toUpperCase();
  }
  return out;
}

module.exports = { initials };
