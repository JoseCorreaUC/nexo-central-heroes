import type { Heroe } from "../../../packages/dominio/tipos";

export type { Heroe };
export type Pagina<T> = { count: number; next: string | null; previous: string | null; results: T[] };
export type EntradaEquipo = { nombre: string; integrantes: number[] };
export type Equipo = {
  id: number;
  usuarioId: number;
  nombre: string;
  integrantes: number[];
  coste: number;
  potencia: number;
  roles: string[];
};
export type EntradaAsignacion = { equipoId: number; misionId: number };
export type Asignacion = { id: number; usuarioId: number; equipoId: number; misionId: number };
export type Credenciales = { usuario: string; clave: string };
export type Usuario = { id: number; usuario: string; rol: "operador" | "coordinador" };
export type Sesion = { token: string; expiraEn: string; usuario: Usuario };
