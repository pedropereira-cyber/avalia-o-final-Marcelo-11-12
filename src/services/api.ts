const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:3000').replace(/\/+$/, '');

export class ApiError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function mensagemPorStatus(status: number): string {
  if (status === 404) return 'Registro não encontrado.';
  if (status === 400 || status === 422) return 'Os dados enviados são inválidos.';
  if (status >= 500) return 'O servidor encontrou um erro. Tente novamente mais tarde.';
  return `A requisição falhou (código ${status}).`;
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...options.headers,
      },
    });
  } catch (error) {
    if (isAbortError(error)) throw error;
    throw new ApiError(
      'Não foi possível conectar à API. Verifique se o JSON Server está em execução.',
    );
  }

  if (!response.ok) {
    throw new ApiError(mensagemPorStatus(response.status), response.status);
  }

  const texto = await response.text();
  return (texto ? JSON.parse(texto) : undefined) as T;
}

export function obterMensagemErro(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return 'Ocorreu um erro inesperado.';
}
