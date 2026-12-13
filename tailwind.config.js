// CSS do site gerado com o Tailwind (antes era compilado no navegador pelo cdn.tailwindcss.com).
// Para gerar de novo depois de mudar classes no HTML:
//   npx tailwindcss@3.4.17 -c tailwind.config.js -i src/tailwind.css -o assets/site.css --minify
module.exports = {
  content: ['./index.html', './admin.html'],
  safelist: [
    // cores dos ícones das categorias (vêm do banco de dados)
    { pattern: /^text-(blue|pink|amber|orange|purple|red|emerald|cyan|yellow|green|sky|indigo|rose|teal|lime|fuchsia|violet)-(300|400|500)$/ },
  ],
  theme: {
    extend: {
      colors: {
        cdcDark: '#081329',
        cdcHeader: '#0F2B5C',
        cdcCardBg: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
};
