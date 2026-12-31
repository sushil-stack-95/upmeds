import mysql, { type Pool, type PoolConnection } from "mysql2/promise";

const globalForMysql = globalThis as typeof globalThis & {
  __upmedsMysqlPool?: Pool;
  __upmedsMysqlTablesReady?: Promise<void>;
};

export function isMysqlConfigured(): boolean {
  return Boolean(
    process.env.MYSQL_URI ||
      (process.env.MYSQL_HOST && process.env.MYSQL_USER && process.env.MYSQL_DATABASE)
  );
}

export function getMysqlPool(): Pool | null {
  if (!isMysqlConfigured()) return null;
  if (globalForMysql.__upmedsMysqlPool) {
    return globalForMysql.__upmedsMysqlPool;
  }

  const host = (process.env.MYSQL_HOST || "").trim().toLowerCase();
  const isLoopback = host === "127.0.0.1" || host === "localhost" || host === "::1";
  const allowPublicKeyRetrieval =
    isLoopback || process.env.MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL === "true";

  const pool = process.env.MYSQL_URI
    ? mysql.createPool({
        uri: process.env.MYSQL_URI,
        allowPublicKeyRetrieval,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      })
    : mysql.createPool({
        host: process.env.MYSQL_HOST,
        port: Number(process.env.MYSQL_PORT || 3306),
        database: process.env.MYSQL_DATABASE || "upmeds_orders",
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD || "",
        allowPublicKeyRetrieval,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });

  globalForMysql.__upmedsMysqlPool = pool;
  return pool;
}

export async function ensureOrderTables(): Promise<Pool | null> {
  const pool = getMysqlPool();
  if (!pool) return null;

  if (!globalForMysql.__upmedsMysqlTablesReady) {
    globalForMysql.__upmedsMysqlTablesReady = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS ecommerce_orders (
          id VARCHAR(80) PRIMARY KEY,
          order_number VARCHAR(40) NOT NULL UNIQUE,
          store_id VARCHAR(80) NOT NULL,
          subdomain VARCHAR(80) NOT NULL,
          customer_name VARCHAR(160) NOT NULL,
          customer_phone VARCHAR(32) NOT NULL,
          delivery_address TEXT NOT NULL,
          fulfillment_type VARCHAR(16) NOT NULL DEFAULT 'DELIVERY',
          payment_method VARCHAR(32) NOT NULL DEFAULT 'WHATSAPP',
          payment_ref VARCHAR(160) NOT NULL DEFAULT '',
          subtotal DECIMAL(10,2) NOT NULL,
          delivery_fee DECIMAL(10,2) NOT NULL DEFAULT 0.00,
          total_amount DECIMAL(10,2) NOT NULL,
          status VARCHAR(32) NOT NULL DEFAULT 'NEW',
          notes TEXT NOT NULL,
          prescription_url VARCHAR(500) NOT NULL DEFAULT '',
          created_at VARCHAR(40) NOT NULL,
          updated_at VARCHAR(40) NOT NULL,
          INDEX idx_orders_subdomain_created (subdomain, created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      const [rxCols] = await pool.query<mysql.RowDataPacket[]>(
        `SHOW COLUMNS FROM ecommerce_orders LIKE 'prescription_url'`
      );
      if (rxCols.length === 0) {
        await pool.query(
          `ALTER TABLE ecommerce_orders ADD COLUMN prescription_url VARCHAR(500) NOT NULL DEFAULT '' AFTER notes`
        );
      }

      await pool.query(`
        CREATE TABLE IF NOT EXISTS ecommerce_order_items (
          id BIGINT AUTO_INCREMENT PRIMARY KEY,
          order_id VARCHAR(80) NOT NULL,
          product_id VARCHAR(80) NOT NULL,
          product_name VARCHAR(255) NOT NULL,
          pack_size VARCHAR(80) NOT NULL DEFAULT '',
          unit_price DECIMAL(10,2) NOT NULL,
          qty INT NOT NULL,
          line_total DECIMAL(10,2) NOT NULL,
          INDEX idx_order_items_order (order_id),
          CONSTRAINT fk_order_items_order
            FOREIGN KEY (order_id) REFERENCES ecommerce_orders(id)
            ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS ecommerce_order_events (
          id BIGINT AUTO_INCREMENT PRIMARY KEY,
          order_id VARCHAR(80) NOT NULL,
          from_status VARCHAR(32) NOT NULL,
          to_status VARCHAR(32) NOT NULL,
          actor_role VARCHAR(40) NOT NULL,
          actor_note VARCHAR(255) NOT NULL DEFAULT '',
          created_at VARCHAR(40) NOT NULL,
          INDEX idx_order_events_order (order_id),
          CONSTRAINT fk_order_events_order
            FOREIGN KEY (order_id) REFERENCES ecommerce_orders(id)
            ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);
    })().catch((err) => {
      globalForMysql.__upmedsMysqlTablesReady = undefined;
      throw err;
    });
  }

  await globalForMysql.__upmedsMysqlTablesReady;
  return pool;
}

/**
 * Executes a callback inside an explicit ACID MySQL InnoDB transaction
 * (BEGIN -> work -> COMMIT, or automatic ROLLBACK on any error).
 */
export async function withMysqlTransaction<T>(
  work: (conn: PoolConnection) => Promise<T>
): Promise<T> {
  const pool = await ensureOrderTables();
  if (!pool) {
    throw new Error("MySQL connection pool is not configured.");
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const result = await work(conn);
    await conn.commit();
    return result;
  } catch (err) {
    try {
      await conn.rollback();
    } catch {
      // ignore secondary rollback failure
    }
    throw err;
  } finally {
    conn.release();
  }
}
