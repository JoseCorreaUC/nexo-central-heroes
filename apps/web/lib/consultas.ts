let API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";
try {
  API = process.env.NEXT_PUBLIC_NEXO_API ?? API;
} catch {
  // el comprobador del taller ejecuta el archivo sin "process"
}

export type MisionDetalle = {
  nombre: string;
  lugar: { nombre: string };
  heroes: { id: number; nombre: string; rol: string }[];
};

async function graphql<T>(query: string, variables: object, token?: string): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const respuesta = await fetch(`${API}/graphql`, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
  });
  const cuerpo = await respuesta.json().catch(() => null);
  // GraphQL puede responder 200 con errores: hay que revisar ambos
  if (cuerpo?.errors?.length) {
    const error = cuerpo.errors[0];
    throw Object.assign(new Error(error.message), { status: error.extensions?.status });
  }
  if (!respuesta.ok) {
    throw Object.assign(new Error(`Error HTTP ${respuesta.status}`), { status: respuesta.status });
  }
  return cuerpo.data as T;
}

export async function consultarMision(id: number): Promise<MisionDetalle> {
  const data = await graphql<{ mision: MisionDetalle }>(
    `query Mision($id: Int!) {
      mision(id: $id) { nombre lugar { nombre } heroes { id nombre rol } }
    }`,
    { id },
  );
  return data.mision;
}

export async function asignarEquipo(token: string, input: { equipoId: number; misionId: number }) {
  const data = await graphql<{ asignarEquipo: { id: number; equipoId: number; misionId: number } }>(
    `mutation Asignar($input: AsignarInput!) {
      asignarEquipo(input: $input) { id equipoId misionId }
    }`,
    { input },
    token,
  );
  return data.asignarEquipo;
}
