/** Demo helper used by tests and the static page build step. */
export function greet(name) {
  const n = name?.trim() || "world";
  return `Hello, ${n}!`;
}
