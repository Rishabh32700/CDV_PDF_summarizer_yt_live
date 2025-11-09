const express = require("express");
const router = express.Router();
router.get("/stats", (req, res) => {
  res.json("dashboard stats hit success");
});

module.exports = router;
