const express = require("express");
const { generateNibedan } = require("../services/ruleEngine");

const router = express.Router();

router.post("/", (req, res) => {
  const { serviceCode, details = {} } = req.body;
  const needed = ["name", "address", "gender"];
  if (serviceCode === "NAGARIKTA_SIFARIS") needed.push("fatherName");
  else needed.push("childName", "birthDate");

  if (needed.some((key) => !details[key])) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  try {
    res.json({ letter: generateNibedan(serviceCode, { ...details, wardNo: 2 }) });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;