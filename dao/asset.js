class Asset {
  constructor(db) {
    this.db = db;
  }

  save(asset, callback) {
    const sql = `
      INSERT INTO assets (id, name, type, serialNumber, owner, status, acquisitionDate, category, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      asset.id,
      asset.name,
      asset.category,
      asset.serialNumber,
      asset.owner,
      asset.status,
      asset.acquisitionDate,
      asset.category,
      asset.description || null,
    ];
    this.db.run(sql, params, function (err) {
      callback(err, err ? null : asset);
    });
  }

  findAll({ sort, order, category, startDate, endDate, dateField } = {}, callback) {
    const ALLOWED_SORT = ["id", "name", "acquisitionDate", "created_at"];
    const ALLOWED_ORDER = ["asc", "desc"];
    const ALLOWED_DATE_FIELD = ["created_at", "updated_at", "acquisitionDate"];

    const col = ALLOWED_SORT.includes(sort) ? sort : "name";
    const dir = ALLOWED_ORDER.includes(order) ? order.toUpperCase() : "ASC";
    const field = ALLOWED_DATE_FIELD.includes(dateField) ? dateField : "acquisitionDate";

    const conditions = ["1=1"];
    const params = [];

    if (category) {
      conditions.push("category = ?");
      params.push(category);
    }
    if (startDate && endDate) {
      conditions.push(`${field} BETWEEN ? AND ?`);
      params.push(startDate, endDate);
    }

    const sql = `SELECT * FROM assets WHERE ${conditions.join(" AND ")} ORDER BY ${col} ${dir}`;
    this.db.all(sql, params, (err, data) => callback(err, data));
  }

  findById(id, callback) {
    const sql = `SELECT * FROM assets WHERE id = ?`;
    this.db.get(sql, [id], (err, data) => callback(err, data));
  }

  update(id, asset, callback) {
    const sql = `
      UPDATE assets
      SET name = ?, type = ?, serialNumber = ?, owner = ?, status = ?, acquisitionDate = ?, category = ?, description = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    const params = [
      asset.name,
      asset.category,
      asset.serialNumber,
      asset.owner,
      asset.status,
      asset.acquisitionDate,
      asset.category,
      asset.description || null,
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

  listCategories(callback) {
    const sql = `SELECT DISTINCT category FROM assets WHERE category IS NOT NULL ORDER BY category ASC`;
    this.db.all(sql, (err, rows) => callback(err, rows ? rows.map(r => r.category) : []));
  }
}

module.exports = (dbConn) => new Asset(dbConn);
