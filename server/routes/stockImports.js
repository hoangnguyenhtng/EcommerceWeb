const express = require("express");
const router = express.Router();

const {
  getAllStockImports,
  getStockImport,
  createStockImport,
  updateStockImport,
  completeStockImport,
  cancelStockImport
} = require("../controllers/stockImports");

router.route("/").get(getAllStockImports).post(createStockImport);
router.route("/:id").get(getStockImport).put(updateStockImport);
router.route("/:id/complete").post(completeStockImport);
router.route("/:id/cancel").post(cancelStockImport);

module.exports = router;
