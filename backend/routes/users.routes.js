const express = require('express');
const router = express.Router();
router.get('/', (req, res) => {
  res.json({ message: "Get all users route works" });
});

router.get('/:id', (req, res) => {
  res.json({ message: `Get user with ID ${req.params.id}` });
});

module.exports = router; // مهم جداً
