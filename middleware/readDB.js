const fs = require("fs").promises;

async function readDB(req, res, next) {
  const data = await fs.readFile("./db/users.json", "utf-8");
  res.locals.users = JSON.parse(data);
  next();
}

module.exports.readDB = readDB;
