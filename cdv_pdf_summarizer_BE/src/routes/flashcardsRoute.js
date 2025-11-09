const express = require("express");
const router = express.Router();
router.get("/", (req, res) => {
  res.json("flashcards fetched success");
});

module.exports = router;
