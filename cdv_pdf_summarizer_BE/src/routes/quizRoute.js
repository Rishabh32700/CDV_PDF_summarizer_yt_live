const express = require("express");
const router = express.Router();
router.get("/", (req, res) => {
  res.json("quiz fetched success");
});
router.get("/attempt/:id", (req, res) => {
  res.json("attempting quiz of a specific id");
});
router.post("/submit/:id", (req, res) => {
  res.json("submitting quiz of a specific id");
});

module.exports = router;
