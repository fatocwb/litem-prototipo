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

// Lista da página Editais: troca de aba, filtro de região e de setores, paginação.
// A página já entrega as listas separadas por aba (uma <ul> por aba); aqui só se decide o que
// aparece. Cada linha chama mostra('aba', posição) no x-show.
// "linhas" chega da página: para cada aba, a lista (na ordem da tela) com { uf, km, ti } de cada edital.
Alpine.data("listaEditais", (linhas, abaInicial) => ({
	aba: abaInicial,
	regiao: "brasil", // "brasil" · "MT" · "MS" · "GO" · "DF" · "100" · "50" (km)
	setores: "todos", // "todos" · "ti" (só na aba Editais Gerais)
	pagina: 1,
	porPagina: 10,

	init() {
		// A aba fica no endereço (#revisao), para mandar o link direto
		const lerUrl = () => {
			const daUrl = location.hash.slice(1);
			if (linhas[daUrl]) this.aba = daUrl;
		};
		lerUrl();
		window.addEventListener("hashchange", lerUrl);
		this.$watch("aba", (aba) => {
			this.pagina = 1;
			history.replaceState(null, "", aba === abaInicial ? location.pathname : `#${aba}`);
		});
		this.$watch("regiao", () => (this.pagina = 1));
		this.$watch("setores", () => (this.pagina = 1));
	},

	// O edital passa no filtro escolhido?
	passa(linha, aba) {
		if (aba === "gerais" && this.setores === "ti" && !linha.ti) return false;
		if (this.regiao === "brasil") return true;
		if (this.regiao === "100" || this.regiao === "50") return linha.km <= Number(this.regiao);
		return linha.uf === this.regiao;
	},
	// Posições (na lista da aba) dos editais que passam no filtro
	visiveis(aba) {
		return linhas[aba].flatMap((linha, i) => (this.passa(linha, aba) ? [i] : []));
	},
	conta(aba) {
		return this.visiveis(aba).length;
	},
	// A linha aparece se é da aba aberta, passa no filtro e cai na página atual
	mostra(aba, i) {
		if (aba !== this.aba) return false;
		const posicao = this.visiveis(aba).indexOf(i);
		return posicao >= (this.pagina - 1) * this.porPagina && posicao >= 0 && posicao < this.pagina * this.porPagina;
	},

	// Para a paginação (pagination-trizzle-03): "Mostrando de a ate de total"
	get total() {
		return this.conta(this.aba);
	},
	get paginas() {
		return Math.max(1, Math.ceil(this.total / this.porPagina));
	},
	get de() {
		return this.total ? (this.pagina - 1) * this.porPagina + 1 : 0;
	},
	get ate() {
		return Math.min(this.pagina * this.porPagina, this.total);
	},
	anterior() {
		if (this.pagina > 1) this.pagina--;
	},
	proxima() {
		if (this.pagina < this.paginas) this.pagina++;
	},
}));

window.Alpine = Alpine;
Alpine.start();
