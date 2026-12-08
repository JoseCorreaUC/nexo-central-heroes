import { comprobarPublicacion } from "./comprobarPublicacion.ts";

const frontend = process.argv[2];
if (!frontend) throw new Error("Uso: node scripts/verificar.ts https://tu-app.vercel.app");
console.log(await comprobarPublicacion(frontend, "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2"));
