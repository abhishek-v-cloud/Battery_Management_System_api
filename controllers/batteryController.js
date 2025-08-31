const dbPromise = require("../db");

// POST /api/battery/data
const addBatteryData = async (req, res) => {
  try {
    const db = await dbPromise; // open db
    const { battery_id, current, voltage, temperature, time } = req.body;

    if (!battery_id || !time) {
      return res.status(400).json({ error: "battery_id and time are required" });
    }

    const addBatteryQuery = `
      INSERT INTO battery_data (battery_id, current, voltage, temperature, time)
      VALUES (?, ?, ?, ?, ?)
    `;

    const result = await db.run(addBatteryQuery, [
      battery_id,
      current,
      voltage,
      temperature,
      time,
    ]);

    res
      .status(200)
      .json({ message: "Data inserted successfully", id: result.lastID });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/battery
const getAllBatteryData = async (req, res) => {
  try {
    const db = await dbPromise; // open db
    const rows = await db.all("SELECT * FROM battery_data");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/battery/:id
const getBatteryData = async (req, res) => {
  try {
    const db = await dbPromise;
    const { id } = req.params;
    const rows = await db.all(
      "SELECT * FROM battery_data WHERE battery_id = ?",
      [id]
    );
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/battery/:id/:field and with optional ?start & ?end
const getBatteryField = async (req, res) => {
  try {
    const db = await dbPromise; 
    const { id, field } = req.params;
    const { start, end } = req.query;
    const allowedFields = ["current", "voltage", "temperature", "time"];

    if (!allowedFields.includes(field)) {
      return res.status(400).json({ error: "Invalid field" });
    }

    let query;
    let params;

    if (start && end) {
      // if there is query in url
      query = `SELECT ${field}, time 
               FROM battery_data 
               WHERE battery_id = ? AND time BETWEEN ? AND ?`;
      params = [id, start, end];
    } else {
      // if there is parameter in url  
      query = `SELECT ${field} 
               FROM battery_data 
               WHERE battery_id = ?`;
      params = [id];
    }

    const rows = await db.all(query, params);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


module.exports = {
  addBatteryData,
  getAllBatteryData,
  getBatteryData,
  getBatteryField,
};


