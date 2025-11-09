const express = require("express");
const router = express.Router();

router.post("/register", (req, res) => {
    console.log(req);
  res.send("register hit success");
});
router.post("/login", (req, res) => {
  res.json("login hit success");
});
router.get("/me", (req, res) => {
  res.json("me hit success");
});

module.exports = router;
