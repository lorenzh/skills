// Display the total for a basket in euros. Quantity is per line.
export function total(lines) {
  return lines.reduce((sum, line) => sum + line.price, 0)
}
