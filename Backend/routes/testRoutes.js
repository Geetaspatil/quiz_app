const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");

router.get("/protected", verifyToken, (req, res) => {
  res.json({
    message: "Protected route working",
    user: req.user
  });
});

module.exports = router;
