import orders from '../data/orders.json' with { type: 'json' };

export function findAllOrders() {
  return orders;
}