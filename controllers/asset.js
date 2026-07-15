const dbConn = require("../infra/connection");
const Asset = require("../dao/asset")(dbConn);

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

// Create
const create = (req, res) => {
  if (req.body.id && req.body.id.length > 6) {
    return res.status(400).json({ error: "ID não pode ter mais de 6 caracteres." });
  }
  Asset.save(req.body, (err, asset) => {
    if (err) return res.status(400).json({ error: err.message });
    res.status(201).json(asset);
  });
};

// Read all
const findAll = (req, res) => {
  const { sort, order, category, startDate, endDate, dateField } = req.query;
  if ((startDate && !DATE_REGEX.test(startDate)) || (endDate && !DATE_REGEX.test(endDate))) {
    return res.status(400).json({ error: "Formato de data inválido. Use YYYY-MM-DD." });
  }
  Asset.findAll({ sort, order, category, startDate, endDate, dateField }, (err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(data);
  });
};

// Read one
const findById = (req, res) => {
  Asset.findById(req.params.id, (err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!data) return res.status(404).json({ error: "Asset not found" });
    res.json(data);
  });
};

// Update
const update = (req, res) => {
  Asset.update(req.params.id, req.body, (err, changes) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!changes) return res.status(404).json({ error: "Asset not found" });
    res.json({ id: req.params.id, ...req.body });
  });
};

// Delete
const remove = (req, res) => {
  Asset.delete(req.params.id, (err, changes) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!changes) return res.status(404).json({ error: "Asset not found" });
    res.status(204).send();
  });
};

// Categories
const getCategories = (req, res) => {
  Asset.listCategories((err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(data);
  });
};

module.exports = { create, findAll, findById, update, remove, getCategories };
