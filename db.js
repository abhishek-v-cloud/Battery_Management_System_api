const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const path = require("path");

const dbPath = path.join(__dirname, "battery.db");

let dbInstance = null;

// initialize DB once
const initDB = async () => {
  if (!dbInstance) {
    dbInstance = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    await dbInstance.exec(`
      CREATE TABLE IF NOT EXISTS battery_data (
        battery_id TEXT PRIMARY KEY,
        current REAL,
        voltage REAL,
        temperature REAL,
        time TEXT
      )
    `);
  }
  return dbInstance;
};

const dbPromise = initDB();
module.exports = dbPromise;
