const dbConn = require("./connection");

const seed = [
  // Notebooks
  ["AST010", "MacBook Pro 16 (M3 Pro)", "Notebooks", "SN-MBP16-0010", "Ana Lima", "in_use", "2024-03-10", "Notebooks", "Usado pela equipe de design para edição de vídeo e prototipação."],
  ["AST011", "MacBook Pro 14 (M3)", "Notebooks", "SN-MBP14-0011", "Carlos Mendes", "in_use", "2024-05-22", "Notebooks", null],
  ["AST012", "MacBook Air 15 (M2)", "Notebooks", "SN-MBA15-0012", "Fernanda Costa", "in_use", "2024-07-01", "Notebooks", null],
  ["AST013", "MacBook Air 13 (M3)", "Notebooks", "SN-MBA13-0013", "Rafael Torres", "maintenance", "2025-01-18", "Notebooks", "Teclado com problema na tecla espaço, enviado para assistência."],
  ["AST014", "MacBook Pro 14 (M4)", "Notebooks", "SN-MBP14-0014", "Julia Ramos", "ordered", "2025-11-05", "Notebooks", "Pedido realizado para novo colaborador."],
  ["AST015", "MacBook Pro 16 (M4 Pro)", "Notebooks", "SN-MBP16-0015", "TI", "in_stock", "2025-09-12", "Notebooks", "Reserva para substituição de emergência."],
  ["AST016", "MacBook Air 13 (M2)", "Notebooks", "SN-MBA13-0016", "Rodrigo Alves", "in_use", "2023-11-30", "Notebooks", null],
  ["AST017", "MacBook Pro 13 (M2)", "Notebooks", "SN-MBP13-0017", "Beatriz Nunes", "retired", "2022-06-14", "Notebooks", "Aposentado após falha na placa-mãe. Aguardando descarte."],

  // Monitores
  ["AST020", "Apple Studio Display", "Monitores", "SN-ASD-0020", "Ana Lima", "in_use", "2024-03-10", "Monitores", null],
  ["AST021", "Apple Studio Display", "Monitores", "SN-ASD-0021", "Carlos Mendes", "in_use", "2024-05-22", "Monitores", null],
  ["AST022", "Apple Pro Display XDR", "Monitores", "SN-APXDR-0022", "Diretoria", "in_use", "2023-08-15", "Monitores", "Reservado exclusivamente para sala da diretoria."],
  ["AST023", "Apple Studio Display", "Monitores", "SN-ASD-0023", "TI", "in_stock", "2025-02-28", "Monitores", null],

  // Celulares
  ["AST030", "iPhone 15 Pro", "Celulares", "SN-IP15P-0030", "Luciana Ferreira", "in_use", "2024-01-10", "Celulares", null],
  ["AST031", "iPhone 15", "Celulares", "SN-IP15-0031", "Marcos Oliveira", "in_use", "2024-02-20", "Celulares", null],
  ["AST032", "iPhone 14 Pro", "Celulares", "SN-IP14P-0032", "Patrícia Gomes", "in_use", "2023-09-05", "Celulares", null],
  ["AST033", "iPhone 16 Pro Max", "Celulares", "SN-IP16PM-0033", "Diretoria", "in_transit", "2025-10-01", "Celulares", "Em trânsito para entrega ao diretor comercial."],
  ["AST034", "iPhone 14", "Celulares", "SN-IP14-0034", "TI", "in_stock", "2023-06-18", "Celulares", "Disponível para empréstimo em viagens corporativas."],
  ["AST035", "iPhone 13", "Celulares", "SN-IP13-0035", "TI", "retired", "2022-04-22", "Celulares", "Aposentado, bateria degradada acima de 80%."],

  // Acessórios
  ["AST050", "Apple Magic Keyboard (Touch ID)", "Acessórios", "SN-AMKB-0050", "Ana Lima", "in_use", "2024-03-10", "Acessórios", null],
  ["AST051", "Apple Magic Mouse", "Acessórios", "SN-AMM-0051", "Ana Lima", "in_use", "2024-03-10", "Acessórios", null],
  ["AST052", "Apple Magic Trackpad", "Acessórios", "SN-AMT-0052", "Carlos Mendes", "in_use", "2024-05-22", "Acessórios", null],
  ["AST053", "AirPods Pro (2ª geração)", "Acessórios", "SN-APP2-0053", "Fernanda Costa", "in_use", "2024-07-01", "Acessórios", null],
  ["AST054", "AirPods Pro (2ª geração)", "Acessórios", "SN-APP2-0054", "TI", "in_stock", "2024-09-10", "Acessórios", "Reserva para novo colaborador."],
  ["AST055", "Apple Pencil Pro", "Acessórios", "SN-APENCIL-0055", "Equipe de Design", "in_use", "2025-01-08", "Acessórios", null],
  ["AST056", "MagSafe Charger (USB-C)", "Acessórios", "SN-MAGSAFE-0056", "TI", "in_stock", "2025-03-14", "Acessórios", "Carregadores extras para sala de reunião."],
];

dbConn.serialize(() => {
  const insert = `INSERT OR IGNORE INTO assets (id, name, type, serialNumber, owner, status, acquisitionDate, category, description, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))`;
  const stmt = dbConn.prepare(insert);
  seed.forEach((row) => stmt.run(row));
  stmt.finalize((err) => {
    if (err) return console.error("Erro ao inserir dados:", err.message);
    console.log(`${seed.length} ativos Apple inseridos com sucesso.`);
    dbConn.close();
  });
});
