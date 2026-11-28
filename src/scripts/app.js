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

// ---------- Ajudantes ----------

// localStorage pode falhar (aba anônima, bloqueio): nunca deixar a tela quebrar.
function lerLocal(chave, padrao) {
	try {
		const v = localStorage.getItem(chave);
		return v ? JSON.parse(v) : padrao;
	} catch (e) {
		return padrao;
	}
}
function gravarLocal(chave, valor) {
	try {
		localStorage.setItem(chave, JSON.stringify(valor));
	} catch (e) {
		// sem armazenamento: segue só na memória
	}
}

async function copiarTexto(texto) {
	try {
		await navigator.clipboard.writeText(texto);
		return true;
	} catch (e) {
		// plano B para navegadores antigos
		const t = document.createElement("textarea");
		t.value = texto;
		document.body.appendChild(t);
		t.select();
		const ok = document.execCommand("copy");
		t.remove();
		return ok;
	}
}

/** "2026-11-21" → "21/11/2026" */
const dataBR = (iso) => (iso ? iso.slice(0, 10).split("-").reverse().join("/") : "");

// ---------- Página do edital (/editais/[id]/) ----------
// Abas (só no edital com análise profunda), gaveta do item, pergunta do "Completar agora" e o aviso
// do "Analisar profundamente". "abas" = ids das abas que existem; vazio quando a página não tem abas.
Alpine.data("detalheEdital", (abas, abaInicial) => ({
	aba: abaInicial,
	item: null, // id do item aberto na gaveta
	pergunta: null, // { id, texto, modelo } do "Completar agora"
	respostas: {}, // id do requisito → "Sim" / "Não" (no protótipo, só até recarregar a página)
	analisar: false, // aviso do "Analisar profundamente"

	init() {
		// A aba fica no endereço (#pontos), para mandar o link direto
		const lerUrl = () => {
			const daUrl = location.hash.slice(1);
			if (abas.includes(daUrl)) this.aba = daUrl;
		};
		lerUrl();
		window.addEventListener("hashchange", lerUrl);
		this.$watch("aba", (aba) => history.replaceState(null, "", aba === abaInicial ? location.pathname : `#${aba}`));
	},
	abrirItem(id) {
		this.item = id;
	},
	irPara(aba) {
		this.aba = aba;
		this.$nextTick(() => this.$refs.abas?.scrollIntoView({ behavior: "smooth", block: "start" }));
	},
	perguntar(id, texto, modelo) {
		this.pergunta = { id, texto, modelo };
	},
	responder(valor) {
		this.respostas[this.pergunta.id] = valor;
		this.pergunta = null;
	},
	// Esc fecha o que está por cima: primeiro a pergunta, depois o aviso, depois a gaveta
	fecharTopo() {
		if (this.pergunta) this.pergunta = null;
		else if (this.analisar) this.analisar = false;
		else this.item = null;
	},
}));

// ---------- Aba "Pedidos de cotação" (Barra do Garças) ----------
// A página entrega o meio de cada texto pronto; aqui só se junta com os dados digitados.
Alpine.data("pedidosCotacao", (dados) => ({
	mostrarOrgao: true,
	soRamo: false,
	verTexto: null,
	copiado: null,
	d: { nome: "", empresa: "", cidade: "", contato: "", prazo: dados.prazo_padrao, ...lerLocal(dados.chave, {}) },

	init() {
		this.$watch("d", (v) => gravarLocal(dados.chave, v));
	},
	pedido(id) {
		return dados.pedidos.find((p) => p.id === id);
	},
	texto(id) {
		const p = this.pedido(id);
		const ou = (v, lugar) => (v && v.trim() ? v.trim() : lugar);
		return (
			`Olá, ${ou(this.d.contato, "[nome do contato]")}, tudo bem? ` +
			`Aqui é ${ou(this.d.nome, "[seu nome]")}, da ${ou(this.d.empresa, "[sua empresa]")}, de ${ou(this.d.cidade, "[cidade/UF]")}.\n` +
			`${this.mostrarOrgao ? dados.linha_com_orgao : dados.linha_sem_orgao} ${p.corpo}\n\n` +
			`Pode responder do jeito que for mais fácil para você: planilha, PDF, áudio ou mensagem. ` +
			`Preciso das respostas até ${this.d.prazo ? dataBR(this.d.prazo) : "[data]"} para fechar a proposta. Obrigado!`
		);
	},
	async copiar(id) {
		if (await copiarTexto(this.texto(id))) {
			this.copiado = id;
			setTimeout(() => (this.copiado = null), 2000);
		}
	},
	linkWhatsApp(id) {
		return `https://wa.me/?text=${encodeURIComponent(this.texto(id))}`;
	},
	linkEmail(id) {
		return `mailto:?subject=${encodeURIComponent(this.pedido(id).assunto)}&body=${encodeURIComponent(this.texto(id))}`;
	},
	textoLongo(id) {
		return this.texto(id).length > 1800;
	},
}));

// ---------- Aba "Controle de respostas" (Barra do Garças; salvo só neste navegador) ----------
const agoraLocal = () => {
	const d = new Date();
	d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
	return d.toISOString().slice(0, 16);
};

Alpine.data("controleRespostas", (categorias, chave) => ({
	envios: lerLocal(chave, []),
	novo: {},
	exportado: false,

	init() {
		this.zerarNovo();
		this.$watch("envios", (v) => gravarLocal(chave, v));
	},
	zerarNovo() {
		this.novo = { id: "", categoria: categorias[0] || "", distribuidor: "", canal: "WhatsApp", mostrouEdital: true, enviadoEm: agoraLocal(), respondeuEm: "", obs: "" };
	},
	adicionar() {
		if (!this.novo.distribuidor.trim()) return;
		this.envios = [...this.envios, { ...this.novo, id: String(Date.now()) }];
		this.zerarNovo();
	},
	marcarResposta(e) {
		e.respondeuEm = agoraLocal();
		this.envios = [...this.envios];
	},
	remover(e) {
		this.envios = this.envios.filter((x) => x.id !== e.id);
	},
	horas(e) {
		if (!e.enviadoEm || !e.respondeuEm) return null;
		const h = (new Date(e.respondeuEm).getTime() - new Date(e.enviadoEm).getTime()) / 3_600_000;
		return Math.max(0, Math.round(h * 10) / 10);
	},
	get responderam() {
		return this.envios.filter((e) => e.respondeuEm).length;
	},
	get taxa() {
		return this.envios.length ? Math.round((this.responderam / this.envios.length) * 100) : 0;
	},
	get mediaHoras() {
		const hs = this.envios.map((e) => this.horas(e)).filter((h) => h !== null);
		return hs.length ? Math.round((hs.reduce((a, b) => a + b, 0) / hs.length) * 10) / 10 : null;
	},
	tempoTexto(h) {
		if (h === null) return "-";
		if (h < 1) return "menos de 1 h";
		return `${h.toLocaleString("pt-BR")} h`;
	},
	dataHora(v) {
		return v ? `${dataBR(v)} ${v.slice(11, 16)}` : "";
	},
	async exportar() {
		const cab = ["Tipo de distribuidor", "Distribuidor", "Canal", "Mostrou o edital?", "Enviado em", "Respondeu em", "Horas até responder", "Observações"];
		const linhas = this.envios.map((e) =>
			[e.categoria, e.distribuidor, e.canal, e.mostrouEdital ? "Sim" : "Não", this.dataHora(e.enviadoEm), this.dataHora(e.respondeuEm), this.horas(e) ?? "", e.obs].join("\t"),
		);
		if (await copiarTexto([cab.join("\t"), ...linhas].join("\n"))) {
			this.exportado = true;
			setTimeout(() => (this.exportado = false), 2000);
		}
	},
}));

// ---------- Página da família do catálogo (/catalogo/[familia]/) ----------
// Gaveta com a ficha do produto, a pergunta do "completar" e a disponibilidade de cada linha.
// No protótipo, o que se completa e a disponibilidade valem só até recarregar a página (no Laravel: salvar).
Alpine.data("familiaCatalogo", (disponibilidades) => ({
	produto: null, // id do produto aberto na gaveta
	pergunta: null, // { chave, texto, unidade } do "completar"
	valor: "",
	respostas: {}, // "2:nucleos" → "12"
	disp: disponibilidades, // id do produto → "em_estoque" / "sob_encomenda"

	abrir(id) {
		this.produto = id;
	},
	completar(chave, texto, unidade) {
		this.pergunta = { chave, texto, unidade };
		this.valor = "";
		this.$nextTick(() => this.$refs.valor?.focus());
	},
	salvar() {
		if (!this.valor.trim()) return;
		const unidade = this.pergunta.unidade ? ` ${this.pergunta.unidade}` : "";
		this.respostas[this.pergunta.chave] = `${this.valor.trim()}${unidade}`;
		this.pergunta = null;
	},
	fecharTopo() {
		if (this.pergunta) this.pergunta = null;
		else this.produto = null;
	},
}));

// ---------- Importar catálogo (/catalogo/importar/) ----------
// Só os passos e as escolhas; no protótipo o arquivo não é lido.
Alpine.data("importarCatalogo", (exemplo) => ({
	exemplo,
	passo: 1,
	arquivo: "",
	modo: "completa", // completa · adicionar
	saida: "arquivar", // arquivar · manter · escolher
	manter: {}, // modelo → true (no "escolher um a um")
	salvo: false,

	escolher(nome) {
		if (!nome) return;
		this.arquivo = nome;
		this.passo = 2;
	},
	textoConfirmar() {
		if (this.modo === "adicionar") return "Entram os produtos novos e as mudanças. O resto do catálogo fica como está.";
		const fica = Object.values(this.manter).filter(Boolean).length;
		const saida = { arquivar: "os que não estão na planilha nova serão arquivados", manter: "os que não estão na planilha nova continuam no catálogo", escolher: `dos que não estão na planilha nova, ${fica} ${fica === 1 ? "fica" : "ficam"} e o resto é arquivado` }[this.saida];
		return `Entram os produtos novos e as mudanças; ${saida}.`;
	},
}));

// ---------- Primeiro acesso (/primeiro-acesso/) e região em Configurações ----------
// "inicial" chega da página: { regiao, ufs, cidade, email }. No protótipo nada é gravado.
const NOME_REGIAO = { cidade: "só da sua cidade", raio_50: "de até 50 km da sua cidade", raio_100: "de até 100 km da sua cidade", estado: "de todo o seu estado", brasil: "do Brasil inteiro" };
Alpine.data("primeiroAcesso", (inicial) => ({
	passo: 1,
	pronto: false,
	regiao: inicial.regiao,
	ufs: inicial.ufs,
	cidade: inicial.cidade,
	email: inicial.email,
	alertaNovo: true,
	alertaRetificacao: true,
	alertaWhatsapp: false,

	resumo() {
		const onde = this.regiao === "estados" ? (this.ufs.length ? `dos estados ${this.ufs.join(", ")}` : "dos estados que você escolher") : NOME_REGIAO[this.regiao];
		return `Você vai ver os editais ${onde} (${this.cidade}). Os alertas vão para ${this.email || "o seu e-mail"}.`;
	},
}));

// ---------- Configurações (/configuracoes/) ----------
// Região, alertas e equipe. No protótipo nada é gravado: "Salvar" só confirma na tela.
Alpine.data("configuracoes", (inicial) => ({
	regiao: inicial.regiao,
	ufs: inicial.ufs,
	cidade: inicial.cidade,
	email: inicial.email,
	alertaNovo: inicial.alertaNovo,
	alertaRetificacao: inicial.alertaRetificacao,
	alertaWhatsapp: false,
	salvo: null, // "regiao" · "alertas"
	novoEmail: "",
	novoPapel: "editor",
	convitesNovos: [],
	removidos: [],

	salvar(parte) {
		this.salvo = parte;
		setTimeout(() => (this.salvo = null), 2500);
	},
	convidar() {
		const email = this.novoEmail.trim();
		if (!email || this.convitesNovos.some((c) => c.email === email)) return;
		this.convitesNovos.push({ email, papelNome: inicial.papeis[this.novoPapel] });
		this.novoEmail = "";
	},
}));

// ---------- Prévias "Em breve" (/mercado/, /propostas/, /propostas/montar/, /documentos/) ----------
// "Quero ser avisado": lembra o clique neste navegador (no Laravel: grava na tabela "interesses").
Alpine.data("querAviso", (funcao) => ({
	ok: lerLocal(`litem:aviso:${funcao}`, false),
	avisar() {
		this.ok = true;
		gravarLocal(`litem:aviso:${funcao}`, true);
	},
}));

window.Alpine = Alpine;
Alpine.start();
