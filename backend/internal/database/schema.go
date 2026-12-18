package database

const schemaSQL = `
CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY,
    email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    display_name  TEXT NOT NULL,
    created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE IF NOT EXISTS categories (
    id       INTEGER PRIMARY KEY,
    slug     TEXT NOT NULL UNIQUE,
    name     TEXT NOT NULL,
    position INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
    id           INTEGER PRIMARY KEY,
    slug         TEXT NOT NULL UNIQUE,
    name         TEXT NOT NULL,
    kind         TEXT NOT NULL CHECK (kind IN ('game', 'gift_card')),
    category_id  INTEGER NOT NULL REFERENCES categories (id),
    platform     TEXT NOT NULL,
    region       TEXT NOT NULL,
    cover_url    TEXT NOT NULL,
    description  TEXT NOT NULL DEFAULT '',
    developer    TEXT NOT NULL DEFAULT '',
    publisher    TEXT NOT NULL DEFAULT '',
    release_date TEXT NOT NULL DEFAULT '',
    keywords     TEXT NOT NULL DEFAULT '',
    msrp_cents   INTEGER NOT NULL CHECK (msrp_cents > 0),
    popularity   INTEGER NOT NULL DEFAULT 0,
    created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE IF NOT EXISTS sellers (
    id            INTEGER PRIMARY KEY,
    name          TEXT NOT NULL UNIQUE,
    rating        REAL NOT NULL,
    reviews_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS offers (
    id          INTEGER PRIMARY KEY,
    product_id  INTEGER NOT NULL REFERENCES products (id),
    seller_id   INTEGER NOT NULL REFERENCES sellers (id),
    price_cents INTEGER NOT NULL CHECK (price_cents > 0),
    UNIQUE (product_id, seller_id)
);

CREATE TABLE IF NOT EXISTS orders (
    id             INTEGER PRIMARY KEY,
    user_id        INTEGER NOT NULL REFERENCES users (id),
    total_cents    INTEGER NOT NULL,
    status         TEXT NOT NULL,
    payment_method TEXT NOT NULL,
    payment_ref    TEXT NOT NULL,
    created_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE IF NOT EXISTS order_items (
    id               INTEGER PRIMARY KEY,
    order_id         INTEGER NOT NULL REFERENCES orders (id),
    offer_id         INTEGER NOT NULL REFERENCES offers (id),
    product_id       INTEGER NOT NULL REFERENCES products (id),
    quantity         INTEGER NOT NULL CHECK (quantity > 0),
    unit_price_cents INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS activation_keys (
    id            INTEGER PRIMARY KEY,
    offer_id      INTEGER NOT NULL REFERENCES offers (id),
    code          TEXT NOT NULL UNIQUE,
    order_item_id INTEGER REFERENCES order_items (id)
);

CREATE TABLE IF NOT EXISTS banners (
    id        INTEGER PRIMARY KEY,
    title     TEXT NOT NULL,
    subtitle  TEXT NOT NULL DEFAULT '',
    image_url TEXT NOT NULL,
    thumb_url TEXT NOT NULL,
    link_url  TEXT NOT NULL,
    position  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS nav_links (
    id       INTEGER PRIMARY KEY,
    label    TEXT NOT NULL,
    icon     TEXT NOT NULL,
    href     TEXT NOT NULL,
    position INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS home_blocks (
    type       TEXT PRIMARY KEY,
    title      TEXT NOT NULL,
    position   INTEGER NOT NULL,
    item_limit INTEGER NOT NULL DEFAULT 10,
    view_all_url TEXT NOT NULL DEFAULT '',
    enabled    INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS idx_offers_product ON offers (product_id, price_cents);
CREATE INDEX IF NOT EXISTS idx_keys_offer_unsold ON activation_keys (offer_id, order_item_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products (category_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders (user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items (order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product ON order_items (product_id);

CREATE VIEW IF NOT EXISTS offer_stock AS
SELECT o.id AS offer_id, o.product_id, o.seller_id, o.price_cents,
       (SELECT COUNT(*) FROM activation_keys k
         WHERE k.offer_id = o.id AND k.order_item_id IS NULL) AS stock
FROM offers o;

CREATE VIEW IF NOT EXISTS product_summary AS
SELECT p.id, p.slug, p.name, p.kind, p.platform, p.region, p.cover_url,
       p.msrp_cents, p.popularity, p.description, p.developer, p.publisher,
       p.release_date, c.slug AS category_slug, c.name AS category_name,
       COALESCE((SELECT MIN(s.price_cents) FROM offer_stock s
                  WHERE s.product_id = p.id AND s.stock > 0), 0) AS from_price_cents,
       (SELECT COUNT(*) FROM offer_stock s
         WHERE s.product_id = p.id AND s.stock > 0) AS offer_count,
       (SELECT COALESCE(SUM(oi.quantity), 0) FROM order_items oi
         WHERE oi.product_id = p.id) AS units_sold
FROM products p
JOIN categories c ON c.id = p.category_id;
`
