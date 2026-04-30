const express = require("express");
const readDB = require("../middleware/readDB");
const writeDB = require("../middleware/writeDB");
const validateAge = require("../middleware/validateAge");
const router = express.Router();

router.post("/register", readDB, validateAge, async (req, res) => {
  const { users } = res.locals;
  const { name, email, password, age } = req.body;
  const exists = users.find((u) => u.email === email);

  if (exists) {
    return res.send("Email already exists");
  }

  users.push({
    id: Date.now(),
    name,
    email,
    password,
    age,
    isLoggedIn: false,
  });

  await writeDB(users);
  res.send("Registered");
});

module.exports.router = router;
