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

  findAll(callback) {
    const sql = `SELECT * FROM assets`;
    this.db.all(sql, (err, data) => callback(err, data));
  }

  findById(id, callback) {
    const sql = `SELECT * FROM assets WHERE id = ?`;
    this.db.get(sql, [id], (err, data) => callback(err, data));
  }

  update(id, asset, callback) {
    const sql = `
      UPDATE assets
      SET name = ?, type = ?, serialNumber = ?, owner = ?, status = ?, acquisitionDate = ?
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
