function validateAge(req, res, next) {
  const { age } = req.body;

  if (!age) {
    return res.send("Age is required");
  }
  if (age < 18 || age > 65) {
    return res.send("Age must be between 18 and 65");
  }
  next();
}

module.exports.validateAge = validateAge;
