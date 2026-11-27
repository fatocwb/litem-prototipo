// Configuração do Astro para o protótipo do LiTem.
// Veio do starter kit (fatocwb/backup-starter-kit), sem Decap CMS, sem blog, sem LESS e sem Netlify.
// O site é 100% estático: o build gera a pasta dist/, que o Cloudflare Pages publica.

import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
	// Endereço público (Cloudflare Workers). Trocar se o projeto mudar de endereço.
	site: "https://litem-prototipo.workers.dev",

	// Gera /editais/barra-do-garcas-pe30-2026/index.html (links sempre terminam em /).
	trailingSlash: "always",

	// Início: vai direto para a lista de editais (no Laravel: Route::redirect('/', '/editais')).
	// No site estático, o Astro gera um index.html que redireciona.
	redirects: { "/": "/editais/" },

	vite: {
		plugins: [tailwindcss()],
		// Prepara o Alpine e o ApexCharts já ao ligar o "npm run dev". Sem isto o Vite só os descobre
		// ao abrir a página e invalida o que já carregou (erros 504 "Outdated Optimize Dep" no console).
		optimizeDeps: { include: ["alpinejs", "apexcharts"] },
	},
});
