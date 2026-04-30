const express = require("express");
require("dotenv").config();
const app = express();
const PORT = process.env.PORT;
const routes = require("./routes");

app.use(express.json());
app.use("/", routes);
app.use((req, res) => {
  res.status(404).send("404 Not Found");
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});