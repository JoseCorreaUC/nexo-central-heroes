export function luminancia(hex: string): number {
  const coincide = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex);
  if (!coincide) throw new Error(`Color hexadecimal inválido: ${hex}`);
  const completo = coincide[1].length === 3 ? coincide[1].replace(/./g, "$&$&") : coincide[1];
  // Cada canal se pasa de sRGB a lineal antes de ponderarlo (definición WCAG)
  const [r, g, b] = [0, 2, 4].map((i) => {
    const canal = parseInt(completo.slice(i, i + 2), 16) / 255;
    return canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(a: string, b: string): number {
  const [clara, oscura] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return Math.round(((clara + 0.05) / (oscura + 0.05)) * 100) / 100;
}

export function cumpleAA(texto: string, fondo: string, grande = false): boolean {
  return contraste(texto, fondo) >= (grande ? 3 : 4.5);
}
