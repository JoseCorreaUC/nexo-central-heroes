import path from "node:path";
import type { NextConfig } from "next";

// La raíz del repositorio está dos niveles arriba: permite importar packages/
const nextConfig: NextConfig = {
  turbopack: { root: path.join(__dirname, "../..") },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "frontend-ucaldas-yanethm.fly.dev", pathname: "/imagenes/**" }],
  },
};

export default nextConfig;
