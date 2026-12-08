import { useEffect, useState } from "react";
import { buscarCultos } from "../../services/cultosService";
import type { Culto } from "../../services/cultosService";
import { cultosFallback } from "../../data/cultosFallback";
import "../../styles/services-section.css";

const CACHE_KEY = "calebe_cultos_cache_v2";

function normalizarCultos(lista: Culto[]): Culto[] {
  return lista.map((culto) => {
    if (culto.titulo.toLowerCase().includes("escola bíblica")) {
      return {
        ...culto,
        horario: "08:00 • Em recesso",
        descricao:
          "Estudo bíblico para crescimento espiritual. (Atividades em recesso no momento — em breve divulgaremos a data de retorno).",
      };
    }
    return culto;
  });
}

function obterCultosIniciais(): Culto[] {
  try {
    localStorage.removeItem("calebe_cultos_cache_v1");
    const salvo = localStorage.getItem(CACHE_KEY);
    if (salvo) {
      const parsed = JSON.parse(salvo);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return normalizarCultos(parsed);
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
          const atualizados = normalizarCultos(dados);
          setCultos(atualizados);
          localStorage.setItem(CACHE_KEY, JSON.stringify(atualizados));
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
