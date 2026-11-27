// JavaScript do navegador. É o equivalente ao resources/js/app.js do Laravel:
// liga o Alpine.js e registra as interações usadas pelos componentes.
// Regra: interação só com Alpine (x-data, x-on:, x-bind:, x-show). Nada de lógica de negócio aqui.

import Alpine from "alpinejs";

// Botão claro/escuro (molde-ui: navbar-flowbite-01). Guarda a escolha no navegador
// e avisa a página com o evento "tema-trocado", para os gráficos (ApexCharts) se redesenharem.
Alpine.data("trocaTema", () => ({
	alternar() {
		const escuro = document.documentElement.classList.toggle("dark");
		try {
			localStorage.setItem("tema", escuro ? "escuro" : "claro");
		} catch (e) {
			// navegador sem localStorage (modo privado): só não guarda a escolha
		}
		window.dispatchEvent(new CustomEvent("tema-trocado", { detail: { escuro } }));
	},
}));

window.Alpine = Alpine;
Alpine.start();
