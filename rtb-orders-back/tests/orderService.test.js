import { getOrders, getOrdersSummary } from "../src/services/orderService.js";

describe("Order service", () => {
  test("should return orders with seller name and formatted price", () => {
    const orders = getOrders();

    expect(orders.length).toBeGreaterThan(0);
    expect(orders[0]).toHaveProperty("sellerName");
    expect(orders[0]).toHaveProperty("formattedPrice");
    expect(orders[0]).toHaveProperty("orderDate");
  });

  test("should return sellers summary", () => {
    const summary = getOrdersSummary();

    expect(summary.length).toBeGreaterThan(0);
    expect(summary[0]).toHaveProperty("sellerName");
    expect(summary[0]).toHaveProperty("formattedTotal");
  });
});
