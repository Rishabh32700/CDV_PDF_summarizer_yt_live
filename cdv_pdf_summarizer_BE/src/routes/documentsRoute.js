const express = require("express");
const router = express.Router();
router.post("/upload", (req, res) => {
  res.json("document upload success");
});
router.get("/", (req, res) => {
  res.json("documents fetched success");
});

module.exports = router;
