export function cancel(order, send) {
  if (order.state !== "open") return false;
  send(order.id);
  return true;
}

export function cancelBatch(orders, send) {
  return orders.filter(order => cancel(order, send));
}
