export function Escotilha({ legenda, valor }) {
  return (
    <div className="escotilha">
      <div className="escotilha-vidro" aria-hidden="true">
        <div className="escotilha-agua" />
        <div className="escotilha-tambor">
          <span className="roupa roupa-1" />
          <span className="roupa roupa-2" />
          <span className="roupa roupa-3" />
        </div>
        <span className="escotilha-reflexo" />
      </div>
      <p className="escotilha-visor painel-digital">
        <small>{legenda}</small>
        {valor}
      </p>
    </div>
  );
}
