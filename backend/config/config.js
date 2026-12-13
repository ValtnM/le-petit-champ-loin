const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env"), quiet: true });

const isLocalDb = ["localhost", "127.0.0.1", "::1"].includes(process.env.DB_HOST);

// Les identifiants MySQL viennent de backend/.env (voir .env.example)
const config = {
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  dialect: "mysql",
  dialectOptions: {
    // Requis par mysql2 sans TLS ; sans risque uniquement si MySQL est sur la même machine
    allowPublicKeyRetrieval: isLocalDb,
  },
};

module.exports = {
  development: config,
  test: config,
  production: config,
};
