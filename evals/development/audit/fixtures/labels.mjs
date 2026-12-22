export function receipt(order) {
  return order.count >= 3 ? Math.round(order.cents * 0.9) : order.cents;
}

export function preview(order) {
  const due = order.count >= 3 ? Math.round(order.cents * 0.9) : order.cents;
  return String(due);
}

export function publicLabel(order) {
  return { title: order.title };
}
