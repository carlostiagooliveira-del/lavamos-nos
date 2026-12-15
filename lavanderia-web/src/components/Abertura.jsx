import { Escotilha } from "./Escotilha.jsx";

export function Abertura({ livres }) {
  return (
    <section className="hero">
      <div className="container hero-grade">
        <div className="hero-texto">
          <h1>
            A lavanderia inteira <span>em um só painel.</span>
          </h1>
          <p>Cadastre as máquinas, atualize a situação de cada uma e veja o que está livre, em uso ou em manutenção.</p>
        </div>
        <Escotilha legenda="Livres agora" valor={livres} />
      </div>
    </section>
  );
}
