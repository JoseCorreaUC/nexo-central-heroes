import type { Credenciales, Sesion, Usuario } from "./tipos";

let API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";
try {
  API = process.env.NEXT_PUBLIC_NEXO_API ?? API;
} catch {
  // el comprobador del taller ejecuta el archivo sin "process"
}

async function pedir(ruta: string, opciones: RequestInit): Promise<Response> {
  const respuesta = await fetch(`${API}/auth${ruta}`, opciones);
  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => null);
    throw Object.assign(new Error(cuerpo?.error?.mensaje ?? `Error HTTP ${respuesta.status}`), {
      status: respuesta.status,
    });
  }
  return respuesta;
}

const enviar = (datos: Credenciales): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(datos),
});

export async function registrarUsuario(datos: Credenciales): Promise<Sesion> {
  return (await pedir("/registro", enviar(datos))).json();
}

export async function iniciarSesion(datos: Credenciales): Promise<Sesion> {
  return (await pedir("/login", enviar(datos))).json();
}

export async function obtenerUsuarioActual(token: string): Promise<Usuario> {
  return (await pedir("/me", { method: "GET", headers: { Authorization: `Bearer ${token}` } })).json();
}

export async function cerrarSesion(token: string): Promise<void> {
  await pedir("/logout", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
}
