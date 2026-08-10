import CONFIG from "../config";
import "../styles/Estilos.css";

export default function Estilos() {
  return (
    <section id="estilos" className="section">
      <div className="container">
        <h2 className="section-title">Estilos</h2>
        <div className="divider" />
        <p className="section-subtitle">Conheça cada estilo e suas características</p>

        <div className="estilos-grid">
          {CONFIG.estilos.map((estilo) => (
            <div className="estilo-card reveal" key={estilo.nome}>
              {/* Foto de referência do estilo */}
              <div className="estilo-ref-wrap">
                {/*
                  Adicione a foto em: public/fotos/estilos/nome.jpg
                  e atualize o caminho em config.js → estilos[].foto
                */}
                <img
                  src={estilo.foto}
                  alt={`Referência ${estilo.nome}`}
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                <div className="estilo-ref-placeholder" style={{ display: "none" }}>
                  {estilo.foto}
                </div>
              </div>

              {/* Conteúdo */}
              <div className="estilo-body">
                <h3 className="estilo-nome">{estilo.nome}</h3>

                <div className="estilo-info">
                  <div className="estilo-info-label">Características</div>
                  <p>{estilo.caracteristicas}</p>
                </div>

                <div className="estilo-info">
                  <div className="estilo-info-label">Tipos de traço</div>
                  <p>{estilo.traco}</p>
                </div>

                <div className="estilo-info">
                  <div className="estilo-info-label">Técnicas utilizadas</div>
                  <p>{estilo.tecnica}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
