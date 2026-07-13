const dbConn = require("../infra/connection");
const Asset = require("../dao/asset")(dbConn);

// Create
const create = (req, res) => {
  Asset.save(req.body, (err, asset) => {
    if (err) return res.status(400).json({ error: err.message });
    res.status(201).json(asset);
  });
};

// Read all
const findAll = (req, res) => {
  const { sort, order } = req.query;
  Asset.findAll(sort, order, (err, data) => {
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

module.exports = { create, findAll, findById, update, remove };
