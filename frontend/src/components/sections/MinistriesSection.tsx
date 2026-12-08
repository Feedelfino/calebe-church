import { useState } from "react";
import "../../styles/ministries-section.css";

interface Ministerio {
  id: string;
  titulo: string;
  descricao: string;
}

const MINISTERIOS: Ministerio[] = [
  {
    id: "worship",
    titulo: "Calebe Worship",
    descricao:
      "Ministério de louvor e adoração, conduzindo a igreja à presença de Deus através da música e arte.",
  },
  {
    id: "teleios",
    titulo: "Teleios",
    descricao:
      "Ministério de jovens focado no discipulado, crescimento espiritual e comunhão entre a juventude da igreja.",
  },
  {
    id: "calebinhos",
    titulo: "Calebinhos",
    descricao:
      "Ministério Infantil dedicado ao cuidado e à formação espiritual das crianças, ensinando princípios bíblicos de forma criativa, lúdica e fundamentada na Palavra de Deus.",
  },
  {
    id: "mulheres",
    titulo: "Mulheres Determinadas",
    descricao:
      "Ministério dedicado ao fortalecimento e edificação das mulheres através da Palavra de Deus, comunhão e apoio mútuo.",
  },
  {
    id: "homens",
    titulo: "Homens Calebe",
    descricao:
      "Tem como propósito formar homens firmes na fé, comprometidos com Deus, com a família e com o Reino, desenvolvendo caráter cristão, liderança espiritual e comunhão.",
  },
  {
    id: "intercessao",
    titulo: "Intercessão",
    descricao:
      "Ministério de Oração Intercessora, levantando um clamor constante diante do trono de Deus pelas necessidades da igreja, das famílias e das nações, crendo que a oração move o céu e transforma realidades.",
  },
  {
    id: "dance",
    titulo: "Calebe Dance",
    descricao:
      "Ministério de dança que expressa adoração por meio do corpo, da arte e da excelência, levando a mensagem do evangelho através do movimento e da sensibilidade espiritual.",
  },
  {
    id: "school",
    titulo: "Calebe School",
    descricao:
      "Ministério de Ensino responsável pelo ensino sistemático da Palavra de Deus, promovendo crescimento espiritual, maturidade cristã e fundamentação bíblica para todas as idades.",
  },
  {
    id: "criative",
    titulo: "Criative",
    descricao:
      "Deus nos deu dons criativos para edificar a Sua Igreja e alcançar o mundo. No Criative, unimos fotografia, vídeo, design e redes sociais com um só objetivo: servir com excelência e apontar para Cristo.",
  },
  {
    id: "casais",
    titulo: "Uma Só Carne",
    descricao:
      "O Uma Só Carne é o ministério de casais da nossa igreja, nascido do desejo de ver famílias saudáveis, restauradas e centradas em Cristo. Inspirados em Gênesis 2:24, acreditamos que um casamento forte reflete o amor de Deus. Promovemos encontros, discipulado e momentos de comunhão para fortalecer a aliança entre marido e mulher em todas as estações da vida.",
  },
];

function MinistriesSection() {
  const [ativoId, setAtivoId] = useState<string | null>(null);

  function toggleMinisterio(id: string) {
    setAtivoId((atual) => (atual === id ? null : id));
  }

  return (
    <section id="ministries" className="ministries-section">
      <div className="container ministries-container">
        <h2>Ministérios</h2>
        <p className="ministries-subtitle">
          Clique sobre um ministério para conhecer seu propósito e saber como participar
        </p>

        <div className="ministries-grid">
          {MINISTERIOS.map((ministerio) => {
            const aberto = ativoId === ministerio.id;
            const whatsappLink =
              "https://wa.me/5511974137435?text=" +
              encodeURIComponent(
                `Olá! Paz do Senhor! Gostaria de conhecer mais e saber como participar do ministério ${ministerio.titulo}.`
              );

            return (
              <article
                key={ministerio.id}
                className={`ministry-card ${aberto ? "ministry-card-open" : ""}`}
                onClick={() => toggleMinisterio(ministerio.id)}
                role="button"
                tabIndex={0}
                aria-expanded={aberto}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleMinisterio(ministerio.id);
                  }
                }}
              >
                <div className="ministry-card-header">
                  <h3>{ministerio.titulo}</h3>
                  <span className="ministry-toggle-icon" aria-hidden="true">
                    {aberto ? "−" : "+"}
                  </span>
                </div>

                {aberto && (
                  <div
                    className="ministry-card-body"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <p>{ministerio.descricao}</p>

                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ministry-cta"
                    >
                      Quero participar deste ministério ↗
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default MinistriesSection;
