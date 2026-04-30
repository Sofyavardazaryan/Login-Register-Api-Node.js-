const fs = require("fs").promises;

async function writeDB(users) {
  await fs.writeFile("./db/users.json", JSON.stringify(users, null, 2));
}

module.exports.writeDB = writeDB;
