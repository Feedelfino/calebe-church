import type { Culto } from "../services/cultosService";

export const cultosFallback: Culto[] = [
  {
    id: 1,
    titulo: "Escola Bíblica",
    dia_semana: "Domingo",
    horario: "08:00 • Em recesso",
    descricao:
      "Estudo bíblico para crescimento espiritual. (Atividades em recesso no momento — em breve divulgaremos a data de retorno).",
  },
  {
    id: 2,
    titulo: "Comunhão ao Senhor",
    dia_semana: "Domingo",
    horario: "10:00",
    descricao:
      "Um tempo de adoração, Palavra e comunhão para toda a família.",
  },
  {
    id: 3,
    titulo: "Noite de Conquista",
    dia_semana: "Quarta-feira",
    horario: "20:00",
    descricao:
      "Uma noite de fé, oração e direção pela Palavra.",
  },
];
