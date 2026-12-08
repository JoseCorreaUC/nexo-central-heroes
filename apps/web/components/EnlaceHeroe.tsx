import Link from "next/link";
import React from "react";

export function rutaHeroe(id: number): string {
  if (!Number.isInteger(id) || id <= 0) throw new Error("ID de héroe inválido");
  return `/heroes/${id}`;
}

// Link navega sin recargar: así se conserva la sesión que está en memoria
export function EnlaceHeroe({ heroe }: { heroe: { id: number; nombre: string } }) {
  return <Link href={rutaHeroe(heroe.id)}>{heroe.nombre}</Link>;
}
