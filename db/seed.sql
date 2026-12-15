-- Placeholder products (fictional names). Run after schema.sql.
INSERT OR IGNORE INTO products (id, name, category, description, price_cents, tag, stock) VALUES
  ('starfall-saga',   'Starfall Saga',   'game',     'Open-world space adventure. Digital key, instant delivery.', 5999, 'New',     50),
  ('iron-circuit',    'Iron Circuit',    'game',     'Co-op racing and builder. Digital key.',                     3999, NULL,      50),
  ('gems-1200',       '1,200 Gems',      'currency', 'Premium currency pack for supported mobile titles.',          999, NULL,     500),
  ('gold-50k',        '50,000 Gold',     'currency', 'In-game gold, delivered to your account.',                    499, NULL,     500),
  ('arena-token-100', 'Arena Token x100','token',    'Event tokens for ranked arena seasons.',                     1450, 'Popular',200),
  ('guild-token-25',  'Guild Token x25', 'token',    'Guild upgrade tokens.',                                       600, NULL,     200);
