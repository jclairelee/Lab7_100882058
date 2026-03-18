var express = require("express");
var router = express.Router();

const bodyParser = require("body-parser");

// middleware setup
router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

// POST route
router.post("/", (req, res) => {
  console.log("POST DATA:", req.body);

  res.send("POST received!");
});

module.exports = router;
