const express = require("express");
const readDB = require("../middleware/readDB");
const writeDB = require("../middleware/writeDB");
const router = express.Router();

router.post("/logout/:id", readDB, async (req, res) => {
  const { users } = res.locals;
  const user = users.find((u) => u.id == req.params.id);

  if (!user) {
    return res.send("User not found");
  }

  user.isLoggedIn = false;
  await writeDB(users);
  res.send("Logout success");
});

module.exports.router = router;
