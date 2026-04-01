const express = require("express");
const router = express.Router();
const { checkSymptoms } = require("../controllers/symptomsController");

router.post("/", checkSymptoms);

module.exports = router;
