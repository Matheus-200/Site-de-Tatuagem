import { useState } from "react";
import CONFIG from "../config";
import "../styles/Contato.css";

// Ícone WhatsApp SVG
function IconeWhatsApp({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export default function Contato() {
  const [form, setForm] = useState({ nome: "", whatsapp: "", estilo: "", descricao: "", link: "" });

  // Atualiza campo do formulário
  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  // Envia formulário via WhatsApp
  function handleSubmit(e) {
    e.preventDefault();

    const linkRef = form.link
      ? `%0A*Link de referência:* ${encodeURIComponent(form.link)}`
      : "";

    const msg =
      `Olá! Gostaria de solicitar um orçamento:%0A%0A` +
      `*Nome:* ${encodeURIComponent(form.nome)}%0A` +
      `*WhatsApp:* ${encodeURIComponent(form.whatsapp)}%0A` +
      `*Estilo:* ${encodeURIComponent(form.estilo)}%0A` +
      `*Ideia:* ${encodeURIComponent(form.descricao)}` +
      linkRef;

    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${msg}`, "_blank");
  }

  return (
    <section id="contato" className="section">
      <div className="container">
        <h2 className="section-title">Contato</h2>
        <div className="divider" />

        <div className="contato-grid">
          {/* --- Info lateral --- */}
          <div className="contato-info reveal">
            <h3>Vamos Criar Juntos?</h3>
            <p>
              Entre em contato para tirar dúvidas, solicitar orçamento ou agendar sua sessão.
              Respondo pelo WhatsApp em até 24h.
            </p>

            <a
              className="contato-whats-btn"
              href={`https://wa.me/${CONFIG.whatsapp}?text=Ol%C3%A1%2C%20quero%20saber%20mais!`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconeWhatsApp size={20} />
              Chamar no WhatsApp
            </a>
          </div>

          {/* --- Formulário de orçamento --- */}
          <form className="reveal" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="nome">Nome *</label>
                  <input
                    type="text" id="nome" name="nome"
                    placeholder="Seu nome completo"
                    value={form.nome} onChange={handleChange} required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="whatsapp">WhatsApp *</label>
                  <input
                    type="tel" id="whatsapp" name="whatsapp"
                    placeholder="(41) 9 9999-9999"
                    value={form.whatsapp} onChange={handleChange} required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="estilo">Estilo Desejado *</label>
                <select id="estilo" name="estilo" value={form.estilo} onChange={handleChange} required>
                  <option value="" disabled>Selecione um estilo</option>
                  <option value="Blackwork">Blackwork</option>
                  <option value="Fineline">Fineline</option>
                  <option value="Colorido">Colorido</option>
                  <option value="Desenhos">Desenhos</option>
                  <option value="Outro">Outro / Não sei ainda</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="descricao">Descrição da Ideia *</label>
                <textarea
                  id="descricao" name="descricao"
                  placeholder="Descreva sua ideia: tema, tamanho aproximado, local do corpo, referências..."
                  value={form.descricao} onChange={handleChange} required
                />
              </div>

              <div className="form-group">
                <label htmlFor="link">Link de Referência (opcional)</label>
                <input
                  type="url" id="link" name="link"
                  placeholder="Cole aqui um link de foto/referência (Pinterest, Instagram, Google Drive...)"
                  value={form.link} onChange={handleChange}
                />
              </div>

              <div className="form-submit">
                <button type="submit" className="btn btn-solid">
                  Enviar Orçamento →
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
