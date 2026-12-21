export function canCancel(order) {
  return order.state === "pending";
}

export function button(order, api) {
  return canCancel(order) ? () => api.cancel(order.id) : undefined;
}

export function shortcut(key, order, api) {
  if (key === "Delete") return api.cancel(order.id);
}

export function cancelSelected(orders, api) {
  return Promise.all(orders.map(order => api.cancel(order.id)));
}
