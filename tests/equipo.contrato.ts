export function probarReducer(reducer: (estado: number[], accion: { tipo: string; id?: number }) => number[]): boolean {
  const igual = (a: number[], b: number[]) => JSON.stringify(a) === JSON.stringify(b);
  // Ejecuta una acción y exige el resultado esperado sin tocar el estado original
  const caso = (estado: number[], accion: { tipo: string; id?: number }, esperado: number[]) => {
    const copia = [...estado];
    const resultado = reducer(estado, accion);
    return igual(resultado, esperado) && igual(estado, copia);
  };
  try {
    return (
      caso([], { tipo: "añadir", id: 1 }, [1]) &&
      caso([1, 2], { tipo: "añadir", id: 3 }, [1, 2, 3]) &&
      caso([1, 2], { tipo: "añadir", id: 2 }, [1, 2]) &&
      caso([1, 2, 3, 4], { tipo: "añadir", id: 5 }, [1, 2, 3, 4]) &&
      caso([1, 2, 3], { tipo: "retirar", id: 2 }, [1, 3]) &&
      caso([1, 3], { tipo: "retirar", id: 9 }, [1, 3]) &&
      caso([1, 2, 3], { tipo: "vaciar" }, [])
    );
  } catch {
    return false;
  }
}
