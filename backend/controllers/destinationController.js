const Destination = require('../models/Destination');

const getAll = (req, res) => {
  res.json(Destination.getAll());
};

const getById = (req, res) => {
  const destination = Destination.getById(req.params.id);
  if (!destination) return res.status(404).json({ error: 'destination not found' });
  res.json(destination);
};

module.exports = { getAll, getById };
