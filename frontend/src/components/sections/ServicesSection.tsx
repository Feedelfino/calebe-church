import { useEffect, useState } from "react";
import { buscarCultos } from "../../services/cultosService";
import type { Culto } from "../../services/cultosService";
import { cultosFallback } from "../../data/cultosFallback";
import "../../styles/services-section.css";

const CACHE_KEY = "calebe_cultos_cache_v1";

function obterCultosIniciais(): Culto[] {
  try {
    const salvo = localStorage.getItem(CACHE_KEY);
    if (salvo) {
      const parsed = JSON.parse(salvo);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignora falha de leitura no localStorage
  }
  return cultosFallback;
}

function ServicesSection() {
  const [cultos, setCultos] = useState<Culto[]>(obterCultosIniciais);

  useEffect(() => {
    let ativo = true;

    async function sincronizarCultos() {
      try {
        const dados = await buscarCultos();
        if (ativo && dados.length > 0) {
          setCultos(dados);
          localStorage.setItem(CACHE_KEY, JSON.stringify(dados));
        }
      } catch (error) {
        console.warn("Usando horários locais enquanto a API inicializa:", error);
      }
    }

    sincronizarCultos();

    return () => {
      ativo = false;
    };
  }, []);

  return (
    <section id="services" className="services-section">
      <div className="container services-container">
        <h2>Horários dos cultos</h2>

        <div className="services-grid">
          {cultos.map((culto) => (
            <article className="service-card" key={culto.id}>
              <span>
                {culto.dia_semana} - {culto.horario}
              </span>

              <h3>{culto.titulo}</h3>

              <p>{culto.descricao}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
