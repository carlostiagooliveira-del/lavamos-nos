-- MODELO DA FICHA: os campos que cada máquina tem.
CREATE TABLE IF NOT EXISTS maquinas (
  id     INTEGER PRIMARY KEY AUTOINCREMENT,
  numero INTEGER NOT NULL UNIQUE,
  tipo   TEXT    NOT NULL CHECK (tipo IN ('lavadora', 'secadora')),
  status TEXT    NOT NULL DEFAULT 'livre' CHECK (status IN ('livre', 'em_uso', 'manutencao'))
  );