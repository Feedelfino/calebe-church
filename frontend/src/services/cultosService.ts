export type Culto = {
  id: number;
  titulo: string;
  dia_semana: string;
  horario: string;
  descricao: string;
};

const API_URL =
  import.meta.env.VITE_API_URL || "https://calebe-church.onrender.com";

export async function buscarCultos(tentativas = 3): Promise<Culto[]> {
  for (let i = 0; i < tentativas; i++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(`${API_URL}/cultos/`, {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Erro HTTP ${response.status}`);
      }

      const data: Culto[] = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    } catch (error) {
      clearTimeout(timeoutId);
      if (i === tentativas - 1) {
        throw error;
      }
      // Aguarda 3 segundos antes de tentar novamente enquanto o Render acorda
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }

  throw new Error("Não foi possível obter os cultos da API");
}
