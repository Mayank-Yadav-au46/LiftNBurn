/**
 * Local start without a system MongoDB install.
 * Boots an in-memory MongoDB, then starts the Express app.
 */
const path = require("path");
const fs = require("fs");
const { MongoMemoryServer } = require("mongodb-memory-server");

async function main() {
  const downloadDir = path.join(__dirname, "..", ".mongo-binaries");
  fs.mkdirSync(downloadDir, { recursive: true });
  process.env.MONGOMS_DOWNLOAD_DIR = downloadDir;

  console.log("Starting in-memory MongoDB...");
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();

  process.env.Mongo_url = uri;
  if (!process.env.secret_key) {
    process.env.secret_key =
      "LiftNBurn_dev_jwt_secret_change_in_production_9f3a2c";
  }
  if (!process.env.PORT) {
    process.env.PORT = "8000";
  }

  console.log("In-memory MongoDB ready");
  require("../app.js");

  const shutdown = async () => {
    await mongod.stop();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main().catch((err) => {
  console.error("Failed to start local server:", err);
  process.exit(1);
});
