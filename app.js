const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const db_connect = require("./db_config");
const sample_router = require("./routes/router");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/user", sample_router);

const PORT = process.env.PORT || 8000;

if (!process.env.secret_key) {
  console.error("secret_key is missing from .env");
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
  db_connect();
});
