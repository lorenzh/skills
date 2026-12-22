import { cancel } from "./orders.mjs";

export function actions(order) {
  return order.state === "open" ? ["cancel"] : [];
}

export function shortcut(key, order, send) {
  return key === "x" && cancel(order, send);
}
