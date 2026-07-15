const dbConn = require("./connection");

const createTable = `
  CREATE TABLE IF NOT EXISTS assets (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    serialNumber TEXT NOT NULL UNIQUE,
    owner TEXT NOT NULL,
    status TEXT NOT NULL,
    acquisitionDate TEXT NOT NULL,
    category TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`;

const seed = [
  ["AST001", "MacBook Pro 14", "Notebook", "SN-MBP-0001", "Leonardo Souza", "in_use", "2025-01-15", "Notebooks"],
  ["AST002", "Dell UltraSharp 27", "Monitor", "SN-DELL-0002", "Paulo Pacheco", "in_use", "2025-02-20", "Monitores"],
  ["AST003", "Cisco Switch 24p", "Network", "SN-CISCO-0003", "TI", "in_stock", "2025-03-10", "Redes"],
];

dbConn.serialize(() => {
  dbConn.run(createTable, (err) => {
    if (err) return console.error("Erro criando tabela:", err.message);
    console.log("Tabela 'assets' pronta.");
  });

  const insert = `INSERT OR IGNORE INTO assets (id, name, type, serialNumber, owner, status, acquisitionDate, category, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))`;
  const stmt = dbConn.prepare(insert);
  seed.forEach((row) => stmt.run(row));
  stmt.finalize(() => {
    console.log("Dados de exemplo inseridos.");
    dbConn.close();
  });
});
