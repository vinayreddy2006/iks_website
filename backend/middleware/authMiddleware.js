const protect = (req, res, next) => {
  // Check for the custom header 'admin-token'
  const secret = req.headers['admin-token'];

  if (secret && secret === process.env.ADMIN_SECRET) {
    next(); // Password matches! Proceed.
  } else {
    res.status(401).json({ message: 'Not authorized. Invalid Admin Password.' });
  }
};

module.exports = { protect };