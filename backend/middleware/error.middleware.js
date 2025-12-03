module.exports = (err, req, res, next) => {
  console.error("ERROR MIDDLEWARE:", err.stack || err);
  res.status(500).json({ error: err.message || 'Something went wrong' });
};
