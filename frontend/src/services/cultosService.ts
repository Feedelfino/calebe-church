export type Culto = {
    id: number;
    titulo: string;
    dia_semana: string;
    horario: string;
    descricao: string;
};

export async function buscarCultos(): Promise<Culto[]> {
    const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
    const response = await fetch(`${API_URL}/cultos/`);

    if (!response.ok) {
        throw new Error("Erro ao buscar cultos");
    }

    const data: Culto[] = await response.json();

    return data;
}