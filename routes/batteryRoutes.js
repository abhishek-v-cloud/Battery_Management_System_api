const express = require("express");
const {
  addBatteryData,
  getAllBatteryData,
  getBatteryData,
  getBatteryField,
} = require("../controllers/batteryController");

const router = express.Router();

router.post("/battery/data", addBatteryData);
router.get("/battery", getAllBatteryData); // this is extra api to see all battery
router.get("/battery/:id", getBatteryData);
router.get("/battery/:id/:field", getBatteryField);


module.exports = router;
