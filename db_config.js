const mongoose = require("mongoose");

async function db_connect() {
  console.log("running db_connect");

  if (!process.env.Mongo_url) {
    console.log("Mongo_url is missing from .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.Mongo_url, { dbName: "Lift_and_burn" });
    console.log("Connection Successful");
  } catch (error) {
    console.log("Error connecting database");
    console.log(error);
    process.exit(1);
  }
}

module.exports = db_connect;
