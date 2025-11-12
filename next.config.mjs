// Para começar a transformar o projeto em um aplicativo Android usando o Capacitor, 
// precisamos primeiro garantir que a configuração do Next.js esteja adequada para exportação estática. 
// Para isso, vamos ajustar o arquivo next.config.mjs para habilitar a exportação estática e desabilitar 
// a otimização de imagens, o que é necessário para aplicativos móveis. Essa é a primeira etapa.
/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',

  images: {
    unoptimized: true,
  },
};

export default nextConfig;