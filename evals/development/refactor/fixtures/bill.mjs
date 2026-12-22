export function receipt(items) {
  let cents = 0;
  const lines = [];
  for (const { name, price, count } of items) {
    const subtotal = price * count;
    const due = count >= 3 ? Math.round(subtotal * 0.9) : subtotal;
    cents += due;
    lines.push(name + " " + due);
  }
  return [...lines, "Total " + cents].join("\n");
}
