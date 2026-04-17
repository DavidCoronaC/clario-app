import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase;

export function getDb(): SQLite.SQLiteDatabase {
  if (!db) {
    db = SQLite.openDatabaseSync('clario.db');
  }
  return db;
}

export async function initDatabase(): Promise<void> {
  const database = getDb();

  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    -- Listas de compras — PRD #3
    CREATE TABLE IF NOT EXISTS shopping_lists (
      id          TEXT PRIMARY KEY,
      name        TEXT NOT NULL,
      status      TEXT NOT NULL DEFAULT 'active',
      is_template INTEGER NOT NULL DEFAULT 0,
      estimated_date TEXT,
      created_at  TEXT NOT NULL,
      updated_at  TEXT NOT NULL,
      user_id     TEXT
    );

    -- Artículos de listas — PRD #3
    CREATE TABLE IF NOT EXISTS list_items (
      id                  TEXT PRIMARY KEY,
      list_id             TEXT NOT NULL,
      name                TEXT NOT NULL,
      category            TEXT NOT NULL,
      quantity            REAL NOT NULL DEFAULT 1,
      unit                TEXT NOT NULL DEFAULT 'pz',
      estimated_price     REAL,
      suggested_place_id  TEXT,
      notes               TEXT,
      barcode             TEXT,
      photo               TEXT,
      product_id          TEXT,
      is_checked          INTEGER NOT NULL DEFAULT 0,
      recurrence_count    INTEGER NOT NULL DEFAULT 0,
      item_order          INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (list_id) REFERENCES shopping_lists(id) ON DELETE CASCADE,
      FOREIGN KEY (suggested_place_id) REFERENCES places(id) ON DELETE SET NULL,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
    );

    -- Gastos — PRD #4
    CREATE TABLE IF NOT EXISTS expenses (
      id             TEXT PRIMARY KEY,
      amount         REAL NOT NULL,
      category       TEXT NOT NULL,
      date           TEXT NOT NULL,
      description    TEXT,
      place_id       TEXT,
      payment_method TEXT,
      ticket_photo   TEXT,
      list_id        TEXT,
      user_id        TEXT,
      created_at     TEXT NOT NULL,
      FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE SET NULL
    );
    CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);

    -- Presupuestos — PRD #4
    CREATE TABLE IF NOT EXISTS budgets (
      id              TEXT PRIMARY KEY,
      month           TEXT NOT NULL,
      global_amount   REAL NOT NULL,
      category_limits TEXT NOT NULL DEFAULT '{}',
      user_id         TEXT,
      UNIQUE(month, user_id)
    );

    -- Lugares — PRD #6
    CREATE TABLE IF NOT EXISTS places (
      id         TEXT PRIMARY KEY,
      name       TEXT NOT NULL,
      category   TEXT NOT NULL,
      address    TEXT,
      latitude   REAL,
      longitude  REAL,
      url        TEXT,
      photo      TEXT,
      notes      TEXT,
      user_id    TEXT,
      created_at TEXT NOT NULL
    );

    -- Catálogo de productos — PRD #7
    CREATE TABLE IF NOT EXISTS products (
      id           TEXT PRIMARY KEY,
      barcode      TEXT,
      name         TEXT NOT NULL,
      brand        TEXT,
      category     TEXT NOT NULL,
      photo        TEXT,
      presentation TEXT,
      notes        TEXT,
      source       TEXT NOT NULL DEFAULT 'manual',
      user_id      TEXT,
      created_at   TEXT NOT NULL
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_products_barcode_user
      ON products(barcode, user_id) WHERE barcode IS NOT NULL;

    -- Historial de precios — PRD #9
    -- Se inserta automáticamente cuando list_items tiene estimated_price > 0
    CREATE TABLE IF NOT EXISTS price_records (
      id           TEXT PRIMARY KEY,
      item_name    TEXT NOT NULL,
      product_id   TEXT,
      price        REAL NOT NULL,
      recorded_at  TEXT NOT NULL,
      place_id     TEXT,
      list_id      TEXT NOT NULL,
      price_type   TEXT NOT NULL DEFAULT 'estimated',
      FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE SET NULL
    );
    CREATE INDEX IF NOT EXISTS idx_price_records_item ON price_records(item_name, recorded_at);
    CREATE INDEX IF NOT EXISTS idx_price_records_place ON price_records(item_name, place_id);

    -- Notificaciones — PRD #8
    CREATE TABLE IF NOT EXISTS notifications (
      id           TEXT PRIMARY KEY,
      type         TEXT NOT NULL,
      title        TEXT NOT NULL,
      body         TEXT NOT NULL,
      is_read      INTEGER NOT NULL DEFAULT 0,
      created_at   TEXT NOT NULL,
      action_route TEXT,
      metadata     TEXT
    );

    -- Metas de ahorro — PRD #10
    CREATE TABLE IF NOT EXISTS goals (
      id                TEXT PRIMARY KEY,
      type              TEXT NOT NULL,
      name              TEXT,
      month             TEXT NOT NULL,
      status            TEXT NOT NULL DEFAULT 'in_progress',
      category          TEXT,
      limit_amount      REAL,
      target_months     INTEGER,
      repeat_next_month INTEGER NOT NULL DEFAULT 0,
      celebration_shown INTEGER NOT NULL DEFAULT 0,
      user_id           TEXT,
      created_at        TEXT NOT NULL
    );

    -- Configuración de re-surtido por artículo — PRD #8
    CREATE TABLE IF NOT EXISTS item_restock_config (
      id                      TEXT PRIMARY KEY,
      item_name               TEXT NOT NULL,
      custom_frequency_days   INTEGER,
      notifications_enabled   INTEGER NOT NULL DEFAULT 1,
      user_id                 TEXT,
      UNIQUE(item_name, user_id)
    );
  `);
}
