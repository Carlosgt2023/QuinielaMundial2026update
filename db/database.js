const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

// En Railway: define DB_PATH como variable de entorno apuntando al volumen
// ej: DB_PATH=/data/quiniela.db
// En local: usa la carpeta db/ por defecto
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'quiniela.db');

let db = null;

async function getDb() {
  if (db) return db;

  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
    console.log(`[DB] Base de datos cargada desde: ${DB_PATH}`);
  } else {
    db = new SQL.Database();
    console.log(`[DB] Nueva base de datos creada en: ${DB_PATH}`);
  }

  initSchema();
  return db;
}

function save() {
  if (!db) return;
  try {
    const data = db.export();
    const buffer = Buffer.from(data);
    // Asegura que el directorio exista (importante en Railway)
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DB_PATH, buffer);
  } catch (err) {
    console.error('[DB] Error al guardar:', err.message);
  }
}

function initSchema() {
  db.run(`
    CREATE TABLE IF NOT EXISTS participants (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS matches (
      id INTEGER PRIMARY KEY,
      group_name TEXT NOT NULL,
      home TEXT NOT NULL,
      away TEXT NOT NULL,
      match_date TEXT,
      real_home INTEGER,
      real_away INTEGER
    );

    CREATE TABLE IF NOT EXISTS forecasts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      participant_id TEXT NOT NULL,
      match_id INTEGER NOT NULL,
      home INTEGER,
      away INTEGER,
      UNIQUE(participant_id, match_id),
      FOREIGN KEY(participant_id) REFERENCES participants(id) ON DELETE CASCADE,
      FOREIGN KEY(match_id) REFERENCES matches(id)
    );
  `);

  const count = db.exec("SELECT COUNT(*) as c FROM matches")[0]?.values[0][0];
  if (!count || count === 0) {
    seedMatches();
  }
  save();
}

function seedMatches() {
  const matches = [
    // Group A
    [1,'A','México','Sudáfrica','Jun 11'],
    [2,'A','Corea del Sur','República Checa','Jun 11'],
    [3,'A','México','Corea del Sur','Jun 18'],
    [4,'A','República Checa','Sudáfrica','Jun 18'],
    [5,'A','México','República Checa','Jun 24'],
    [6,'A','Corea del Sur','Sudáfrica','Jun 24'],
    // Group B
    [7,'B','Canadá','Bosnia y Herzegovina','Jun 12'],
    [8,'B','Qatar','Suiza','Jun 12'],
    [9,'B','Canadá','Qatar','Jun 18'],
    [10,'B','Suiza','Bosnia y Herzegovina','Jun 18'],
    [11,'B','Canadá','Suiza','Jun 24'],
    [12,'B','Bosnia y Herzegovina','Qatar','Jun 24'],
    // Group C
    [13,'C','Brasil','Marruecos','Jun 12'],
    [14,'C','Haití','Escocia','Jun 12'],
    [15,'C','Brasil','Haití','Jun 19'],
    [16,'C','Escocia','Marruecos','Jun 19'],
    [17,'C','Brasil','Escocia','Jun 25'],
    [18,'C','Marruecos','Haití','Jun 25'],
    // Group D
    [19,'D','Estados Unidos','Paraguay','Jun 12'],
    [20,'D','Australia','Turquía','Jun 12'],
    [21,'D','Estados Unidos','Australia','Jun 19'],
    [22,'D','Turquía','Paraguay','Jun 19'],
    [23,'D','Estados Unidos','Turquía','Jun 25'],
    [24,'D','Paraguay','Australia','Jun 25'],
    // Group E
    [25,'E','Alemania','Curazao','Jun 13'],
    [26,'E','Costa de Marfil','Ecuador','Jun 13'],
    [27,'E','Alemania','Costa de Marfil','Jun 20'],
    [28,'E','Ecuador','Curazao','Jun 20'],
    [29,'E','Alemania','Ecuador','Jun 26'],
    [30,'E','Curazao','Costa de Marfil','Jun 26'],
    // Group F
    [31,'F','Países Bajos','Japón','Jun 13'],
    [32,'F','Suecia','Túnez','Jun 13'],
    [33,'F','Países Bajos','Suecia','Jun 20'],
    [34,'F','Túnez','Japón','Jun 20'],
    [35,'F','Países Bajos','Túnez','Jun 26'],
    [36,'F','Japón','Suecia','Jun 26'],
    // Group G
    [37,'G','Bélgica','Egipto','Jun 14'],
    [38,'G','Irán','Nueva Zelanda','Jun 14'],
    [39,'G','Bélgica','Irán','Jun 21'],
    [40,'G','Nueva Zelanda','Egipto','Jun 21'],
    [41,'G','Bélgica','Nueva Zelanda','Jun 27'],
    [42,'G','Egipto','Irán','Jun 27'],
    // Group H
    [43,'H','España','Cabo Verde','Jun 14'],
    [44,'H','Arabia Saudita','Uruguay','Jun 14'],
    [45,'H','España','Arabia Saudita','Jun 21'],
    [46,'H','Uruguay','Cabo Verde','Jun 21'],
    [47,'H','España','Uruguay','Jun 27'],
    [48,'H','Cabo Verde','Arabia Saudita','Jun 27'],
    // Group I
    [49,'I','Francia','Senegal','Jun 16'],
    [50,'I','Irak','Noruega','Jun 16'],
    [51,'I','Francia','Irak','Jun 22'],
    [52,'I','Noruega','Senegal','Jun 22'],
    [53,'I','Francia','Noruega','Jun 26'],
    [54,'I','Senegal','Irak','Jun 26'],
    // Group J
    [55,'J','Argentina','Argelia','Jun 16'],
    [56,'J','Austria','Jordania','Jun 16'],
    [57,'J','Argentina','Austria','Jun 23'],
    [58,'J','Jordania','Argelia','Jun 23'],
    [59,'J','Argentina','Jordania','Jun 27'],
    [60,'J','Argelia','Austria','Jun 27'],
    // Group K
    [61,'K','Portugal','RD Congo','Jun 17'],
    [62,'K','Uzbekistán','Colombia','Jun 17'],
    [63,'K','Portugal','Uzbekistán','Jun 23'],
    [64,'K','Colombia','RD Congo','Jun 23'],
    [65,'K','Portugal','Colombia','Jun 27'],
    [66,'K','RD Congo','Uzbekistán','Jun 27'],
    // Group L
    [67,'L','Inglaterra','Croacia','Jun 17'],
    [68,'L','Ghana','Panamá','Jun 17'],
    [69,'L','Inglaterra','Ghana','Jun 24'],
    [70,'L','Panamá','Croacia','Jun 24'],
    [71,'L','Inglaterra','Panamá','Jun 27'],
    [72,'L','Croacia','Ghana','Jun 27'],
  ];

  const stmt = db.prepare(
    "INSERT OR IGNORE INTO matches (id, group_name, home, away, match_date) VALUES (?,?,?,?,?)"
  );
  matches.forEach(m => stmt.run(m));
  stmt.free();
  console.log('[DB] Partidos sembrados correctamente.');
}

function all(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

function get(sql, params = []) {
  return all(sql, params)[0] || null;
}

function run(sql, params = []) {
  db.run(sql, params);
  save();
}

module.exports = { getDb, all, get, run, save };
