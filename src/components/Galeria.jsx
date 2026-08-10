import { useState } from "react";
import CONFIG from "../config";
import "../styles/Galeria.css";

const FILTROS = ["todos", "blackwork", "fineline", "colorido", "desenhos"];

function IconeImagem() {
  return (
    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ opacity: 0.4 }}>
      <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth={1.5} />
      <path strokeWidth={1.5} d="m3 16 5-5 4 4 3-3 6 6" />
      <circle cx="8.5" cy="8.5" r="1.5" strokeWidth={1.5} />
    </svg>
  );
}

export default function Galeria() {
  const [ativo, setAtivo] = useState("todos");
  const [lightbox, setLightbox] = useState(null);
  const [erros, setErros] = useState({}); // { [src]: true }

  function handleKeyDown(e) {
    if (e.key === "Escape") setLightbox(null);
  }

  function handleErro(src) {
    setErros((prev) => ({ ...prev, [src]: true }));
  }

  const itensFiltrados = CONFIG.galeria.filter(
    (item) => ativo === "todos" || item.categoria === ativo
  );

  return (
    <section id="galeria" className="section">
      <div className="container">
        <h2 className="section-title">Galeria</h2>
        <div className="divider" />
        <p className="section-subtitle">Clique na imagem para ampliar</p>

        <div className="filtros">
          {FILTROS.map((f) => (
            <button
              key={f}
              className={`filtro-btn ${ativo === f ? "ativo" : ""}`}
              onClick={() => setAtivo(f)}
            >
              {f === "todos" ? "Todos" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="galeria-grid">
          {itensFiltrados.map((item) => (
            <div
              className="galeria-item"
              key={item.src}
              onClick={() => setLightbox(item)}
            >
              {erros[item.src] ? (
                <div className="galeria-placeholder">
                  <IconeImagem />
                  <span>{item.categoria}</span>
                  <span style={{ fontSize: "0.7rem" }}>{item.src}</span>
                </div>
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="galeria-img"
                  onError={() => handleErro(item.src)}
                />
              )}

              <div className="galeria-overlay">
                <span className="galeria-tag-badge">
                  {item.categoria.charAt(0).toUpperCase() + item.categoria.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="lightbox open"
          onClick={(e) => e.target === e.currentTarget && setLightbox(null)}
          onKeyDown={handleKeyDown}
        >
          <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
          <img src={lightbox.src} alt={lightbox.alt} />
        </div>
      )}
    </section>
  );
}