import { getOrders, getOrdersSummary } from "../services/orderService.js";

export function listOrders(req, res, next) {
  try {
    res.json({
      data: getOrders(),
    });
  } catch (error) {
    next(error);
  }
}

export function listOrdersSummary(req, res, next) {
  try {
    res.json({
      data: getOrdersSummary(),
    });
  } catch (error) {
    next(error);
  }
}
