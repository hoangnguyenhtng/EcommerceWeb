const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getRevenueChartData,
  getTopSellingProducts,
  getLowStockProducts,
  getRecentOrders
} = require("../controllers/dashboard");

router.route("/stats").get(getDashboardStats);
router.route("/revenue").get(getRevenueChartData);
router.route("/top-products").get(getTopSellingProducts);
router.route("/low-stock").get(getLowStockProducts);
router.route("/recent-orders").get(getRecentOrders);

module.exports = router;
