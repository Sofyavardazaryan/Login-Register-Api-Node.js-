const express = require("express");

const readDB = require("../middleware/readDB");
const writeDB = require("../middleware/writeDB");

const router = express.Router();

router.post("/login", readDB, async (req, res) => {
  const { users } = res.locals;
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.send("Wrong email or password");
  }

  user.isLoggedIn = true;
  await writeDB(users);
  res.send("Login success");
});

module.exports.router = router;
