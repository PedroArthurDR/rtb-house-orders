import { findAllOrders } from "../repositories/orderRepository.js";
import { findAllSellers } from "../repositories/sellerRepository.js";

function formatCurrency(value) {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
  }).format(value);
}

function getOrderDate(orderId) {
  const value = String(orderId);
  const year = value.slice(0, 4);
  const month = value.slice(4, 6);

  return `${year}-${month}`;
}

function getCountryFlag(country) {
  const flags = {
    BRA: "🇧🇷",
    ARG: "🇦🇷",
    MEX: "🇲🇽",
  };

  return flags[country] || "🏳️";
}

export function getOrders() {
  const orders = findAllOrders();
  const sellers = findAllSellers();

  return orders.map((order) => {
    const seller = sellers.find((item) => item.id === order.seller);

    return {
      ...order,
      sellerName: seller ? seller.name : "Unknown seller",
      formattedPrice: formatCurrency(order.price),
      orderDate: getOrderDate(order.orderId),
      countryFlag: getCountryFlag(order.country),
    };
  });
}

export function getOrdersSummary() {
  const orders = getOrders();
  const sellers = findAllSellers();

  return sellers.map((seller) => {
    const total = orders
      .filter((order) => order.seller === seller.id)
      .reduce((sum, order) => sum + order.price, 0);

    return {
      sellerId: seller.id,
      sellerName: seller.name,
      total,
      formattedTotal: formatCurrency(total),
    };
  });
}
