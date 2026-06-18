const express = require("express");
const router = express.Router();

const {
  healthCheck,
  compareModels,
} = require("../controllers/aiController");

router.get("/health", healthCheck);
router.post("/compare", compareModels);

module.exports = router;