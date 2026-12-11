import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    // Endereços do site antigo apontando para as páginas equivalentes do novo design.
    return [
      { source: "/portfolio", destination: "/projetos", permanent: true },
      { source: "/quem-somos", destination: "/sobre", permanent: true },
      { source: "/servicos", destination: "/solucoes", permanent: true },
      { source: "/termos-de-uso", destination: "/privacidade", permanent: true },
    ];
  },
};

export default nextConfig;
