const express = require("express");
const router = express.Router();

const {
  getAllStockLogs,
  getStockLogsByProduct,
  createStockAdjustment
} = require("../controllers/stockLogs");

router.route("/").get(getAllStockLogs);
router.route("/adjust").post(createStockAdjustment);
router.route("/product/:productId").get(getStockLogsByProduct);

module.exports = router;
