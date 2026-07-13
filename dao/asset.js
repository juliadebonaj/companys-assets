class Asset {
  constructor(db) {
    this.db = db;
  }

  save(asset, callback) {
    const sql = `
      INSERT INTO assets (id, name, type, serialNumber, owner, status, acquisitionDate)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      asset.id,
      asset.name,
      asset.type,
      asset.serialNumber,
      asset.owner,
      asset.status,
      asset.acquisitionDate,
    ];
    this.db.run(sql, params, function (err) {
      callback(err, err ? null : asset);
    });
  }

  findAll(sort, order, callback) {
    const ALLOWED_SORT = ["id", "name", "acquisitionDate", "created_at"];
    const ALLOWED_ORDER = ["asc", "desc"];
    const col = ALLOWED_SORT.includes(sort) ? sort : "name";
    const dir = ALLOWED_ORDER.includes(order) ? order.toUpperCase() : "ASC";
    const sql = `SELECT * FROM assets ORDER BY ${col} ${dir}`;
    this.db.all(sql, (err, data) => callback(err, data));
  }

  findById(id, callback) {
    const sql = `SELECT * FROM assets WHERE id = ?`;
    this.db.get(sql, [id], (err, data) => callback(err, data));
  }

  update(id, asset, callback) {
    const sql = `
      UPDATE assets
      SET name = ?, type = ?, serialNumber = ?, owner = ?, status = ?, acquisitionDate = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    const params = [
      asset.name,
      asset.type,
      asset.serialNumber,
      asset.owner,
      asset.status,
      asset.acquisitionDate,
      id,
    ];
    this.db.run(sql, params, function (err) {
      callback(err, this ? this.changes : 0);
    });
  }

  delete(id, callback) {
    const sql = `DELETE FROM assets WHERE id = ?`;
    this.db.run(sql, [id], function (err) {
      callback(err, this ? this.changes : 0);
    });
  }
}

module.exports = (dbConn) => new Asset(dbConn);
