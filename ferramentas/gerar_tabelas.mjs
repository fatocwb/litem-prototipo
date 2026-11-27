// Gera os dados das telas da v2 em src/data/tabelas/, no formato das tabelas futuras do Laravel
// (cada arquivo = uma lista de linhas, com id, colunas em snake_case e chaves <tabela>_id).
//
// Rodar (na raiz do projeto):  node ferramentas/gerar_tabelas.mjs
//
// De onde vêm os dados:
//   - src/data/geral.json e src/data/editais/*.json: os editais da v1 (reais, do PNCP) e a conferência
//     simulada com o catálogo de exemplo (gerados por ferramentas/gerar_demo.py);
//   - ferramentas/pncp/lista_*.json: a resposta da API do PNCP (objeto completo e situação de cada pregão).
//
// O que é simulado aqui (no app de verdade, quem calcula é o "motor"):
//   - a empresa (TesteTech, em Cuiabá-MT, como na tela Configurações da v1);
//   - quais editais ela já abriu (visto_em) e se mudaram depois disso;
//   - a distância da sede da empresa até a cidade do edital (coordenadas aproximadas, em linha reta).
//
// Tabelas geradas (as que a Tela 1 usa): empresas, editais, triagens.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lerJson = (p) => JSON.parse(fs.readFileSync(path.join(RAIZ, p), "utf8"));
const gravarJson = (nome, linhas) => {
	const destino = path.join(RAIZ, "src/data/tabelas", `${nome}.json`);
	fs.mkdirSync(path.dirname(destino), { recursive: true });
	fs.writeFileSync(destino, JSON.stringify(linhas, null, "\t") + "\n");
	console.log(`${nome}.json: ${linhas.length} linhas`);
};

const geral = lerJson("src/data/geral.json");

// ---------- Resposta da API do PNCP (para o objeto completo e a situação) ----------
const pncp = new Map();
for (const uf of ["DF", "GO", "MS", "MT"]) {
	for (const pagina of [1, 2]) {
		for (const c of lerJson(`ferramentas/pncp/lista_${uf}_${pagina}.json`).data) pncp.set(c.numeroControlePNCP, c);
	}
}

// ---------- empresas ----------
const empresas = [{ id: 1, nome: "TesteTech", municipio: "Cuiabá", uf: "MT" }];

// ---------- Ajudantes ----------

/** "2026-11-25T08:30:00-03:00" → "2026-11-25 08:30:00" (como o banco guarda; horário de Brasília) */
const dataHora = (iso) => (iso ? iso.slice(0, 19).replace("T", " ") : null);

/** Número de controle do PNCP a partir do link (…/editais/03439239000150/2026/104 → 03439239000150-1-000104/2026) */
function controleDoLink(link) {
	const m = link?.match(/editais\/(\d{14})\/(\d{4})\/(\d+)/);
	return m ? `${m[1]}-1-${m[3].padStart(6, "0")}/${m[2]}` : null;
}

const MODO = { aberto: "aberto", "aberto-fechado": "aberto_fechado", "fechado-aberto": "fechado_aberto" };
/** "Aberto-Fechado" → "aberto_fechado" ("Aberto, com inversão de fases" → "aberto": a inversão fica na análise) */
const modoDisputa = (texto) => MODO[(texto || "").toLowerCase().split(",")[0].trim()] ?? "aberto";

/** Texto da v1 ("Por item: …", "Por lote: …") → valor fixo da tabela */
function formaDisputa(texto) {
	const t = (texto || "").toLowerCase();
	if (t.startsWith("por item")) return "por_item";
	if (t.startsWith("por lote") || t.startsWith("por grupo")) return "por_grupo";
	if (t.startsWith("global")) return "global";
	return "nao_identificada";
}

const SITUACAO = { "Divulgada no PNCP": "divulgada", Suspensa: "suspensa", Revogada: "revogada" };

// Siglas que voltam a ficar em maiúsculas depois de passar um texto TODO EM MAIÚSCULAS para minúsculas
const SIGLAS = new Set(["ti", "srp", "ubs", "cftv", "epi", "glp", "sus", "mt", "ms", "go", "df", "ba", "mg", "anm", "cras", "caps", "emei", "cmei", "ii", "iii"]);

/** Resumo do objeto para a lista: tira o começo burocrático, acerta as maiúsculas e corta em ~110 letras. */
function resumir(objeto) {
	let t = objeto.replace(/\s+/g, " ").trim();
	t = t.replace(/^\[[^\]]*\]\s*[-–]?\s*/, ""); // "[Portal de Compras Públicas] - …"
	t = t.replace(/^(o\s+)?presente\s+(termo de refer[êe]ncia|edital|preg[ãa]o)[^,]*?tem\s+(por|como)\s+objeto\s+(a|o)?\s*/i, "");
	const letras = t.replace(/[^A-Za-zÀ-ú]/g, "");
	const maiusculas = letras.replace(/[^A-ZÀ-Ý]/g, "");
	if (letras.length && maiusculas.length / letras.length > 0.6) {
		t = t.toLowerCase().replace(/[a-zà-ú]+/g, (p) => (SIGLAS.has(p) ? p.toUpperCase() : p));
	}
	t = t.charAt(0).toUpperCase() + t.slice(1);
	if (t.length > 110) t = t.slice(0, 110).replace(/[\s,;:.–-]+\S*$/, "") + "…";
	return t;
}

// Resumos escritos à mão para os editais da triagem (os que a empresa vai olhar de perto).
// No app de verdade, o motor escreve esse resumo ao ler o edital.
const RESUMO = {
	"pncp-00299388000173-2026-34": "15 estações de trabalho com monitor ultrawide de 34 polegadas",
	"pncp-00508903000188-2026-2069": "Impressoras, multifuncionais, scanners e plotter",
	"pncp-00530352000159-2026-287": "Tablets novos",
	"pncp-00531640000128-2026-124": "MiniPCs, notebooks, webcams e workstations",
	"pncp-03238888000193-2026-35": "Equipamentos, periféricos e suprimentos de informática",
	"pncp-03347101000121-2026-182": "Mobiliário, eletrodomésticos e eletroeletrônicos",
	"pncp-03347101000121-2026-197": "Equipamentos de TI, videoconferência e telas interativas",
	"pncp-03501558000149-2026-81": "Notebooks e tela de projeção para as escolas",
	"pncp-15126437000305-2026-4379": "Microcomputadores, notebooks e monitores para hospitais universitários",
	"pncp-45806349000153-2026-8": "Equipamentos de informática e impressão para as escolas",
	"barra-do-garcas-pe30-2026": "Materiais de informática (registro de preços por 12 meses)",
	"exemplo-lote": "Notebooks, desktops e nobreaks (exemplo fictício)",
};

// Editais que a empresa já abriu (simulação). "Hoje", no protótipo, é 16/11/2026: o dia da consulta ao PNCP.
// Quem não está aqui nunca foi aberto (visto_em vazio = novo).
const VISTO_EM = {
	"pncp-00531640000128-2026-124": "2026-11-08 14:20:00", // aberto antes da mudança de 10/11 → "↻ atualizado"
	"pncp-03501558000149-2026-81": "2026-11-13 09:05:00",
	"pncp-45806349000153-2026-8": "2026-11-12 16:40:00",
	"barra-do-garcas-pe30-2026": "2026-11-14 10:00:00",
	"pncp-03238888000193-2026-35": "2026-11-12 11:30:00",
	"pncp-15126437000305-2026-4379": "2026-11-05 08:50:00", // aberto antes da mudança de 09/11 → "↻ atualizado"
	"exemplo-lote": "2026-11-13 15:00:00",
};

// Análise profunda já feita (só Barra do Garças, o caso analisado à mão; data do "analisadoEm" da v1)
const ANALISE_PROFUNDA_EM = { "barra-do-garcas-pe30-2026": "2026-11-14 10:00:00" };

// Motivo da aba Parcial (o motor escreve a partir dos lotes ou grupos)
const MOTIVO_PARCIAL = { "exemplo-lote": "Lote 2 incompleto: falta 1 item" };

// Coordenadas aproximadas das sedes dos municípios (latitude, longitude), para a distância até a empresa.
// "Cidade Exemplo" é fictícia: fica de fora e recebe uma distância fixa.
const COORD = {
	"Cuiabá-MT": [-15.6, -56.1], "Alta Floresta-MT": [-9.88, -56.09], "Alto Taquari-MT": [-17.82, -53.29],
	"Barra do Garças-MT": [-15.89, -52.26], "Cláudia-MT": [-11.51, -54.88], "Conquista D'Oeste-MT": [-14.54, -59.54],
	"Juína-MT": [-11.38, -58.74], "Lucas do Rio Verde-MT": [-13.05, -55.91], "Mirassol d'Oeste-MT": [-15.68, -58.1],
	"Nobres-MT": [-14.72, -56.33], "Nova Santa Helena-MT": [-10.87, -55.19], "Nova Ubiratã-MT": [-12.98, -55.26],
	"Novo Horizonte do Norte-MT": [-11.41, -57.35], "Querência-MT": [-12.61, -52.18], "Rondonópolis-MT": [-16.47, -54.64],
	"Tabaporã-MT": [-11.3, -56.83], "Tapurah-MT": [-12.69, -56.52],
	"Goiânia-GO": [-16.68, -49.25], "Anápolis-GO": [-16.33, -48.95], "Aragoiânia-GO": [-16.91, -49.45],
	"Cachoeira Alta-GO": [-18.76, -50.94], "Caldas Novas-GO": [-17.74, -48.62], "Catalão-GO": [-18.17, -47.94],
	"Cavalcante-GO": [-13.8, -47.46], "Ceres-GO": [-15.31, -49.6], "Diorama-GO": [-16.23, -51.25],
	"Formosa-GO": [-15.54, -47.33], "Goiás-GO": [-15.93, -50.14], "Iaciara-GO": [-14.1, -46.63],
	"Inhumas-GO": [-16.36, -49.5], "Luziânia-GO": [-16.25, -47.95], "Minaçu-GO": [-13.53, -48.22],
	"Rio Verde-GO": [-17.8, -50.93], "Senador Canedo-GO": [-16.71, -49.09], "Trindade-GO": [-16.65, -49.49],
	"Brasília-DF": [-15.79, -47.88],
	"Campo Grande-MS": [-20.44, -54.65], "Água Clara-MS": [-20.45, -52.88], "Bandeirantes-MS": [-19.92, -54.36],
	"Bataguassu-MS": [-21.71, -52.42], "Bela Vista-MS": [-22.11, -56.52], "Bodoquena-MS": [-20.54, -56.71],
	"Bonito-MS": [-21.13, -56.48], "Cassilândia-MS": [-19.11, -51.73], "Chapadão do Sul-MS": [-18.79, -52.62],
	"Fátima do Sul-MS": [-22.38, -54.51], "Inocência-MS": [-19.73, -51.93], "Jaraguari-MS": [-20.14, -54.4],
	"Paranaíba-MS": [-19.68, -51.19], "Porto Murtinho-MS": [-21.7, -57.88], "Rio Negro-MS": [-19.45, -54.99],
	"São Gabriel do Oeste-MS": [-19.39, -54.57],
};

/** Distância em linha reta, em km, arredondada (fórmula de haversine) */
function distanciaKm(de, ate) {
	const rad = (g) => (g * Math.PI) / 180;
	const [la1, lo1] = de;
	const [la2, lo2] = ate;
	const a = Math.sin(rad(la2 - la1) / 2) ** 2 + Math.cos(rad(la1)) * Math.cos(rad(la2)) * Math.sin(rad(lo2 - lo1) / 2) ** 2;
	return Math.round(6371 * 2 * Math.asin(Math.sqrt(a)));
}

// ---------- editais e triagens ----------
const editais = [];
const triagens = [];
const sede = COORD[`${empresas[0].municipio}-${empresas[0].uf}`];

geral.editais.forEach((v1, i) => {
	const id = i + 1;
	// número de controle: a capa já traz; o demo está no arquivo do edital; o de Barra sai do link do PNCP
	let controle = v1.controle ?? null;
	if (!controle && v1.slug) controle = lerJson(`src/data/editais/${v1.slug}.json`).controle ?? null;
	if (!controle || controle === "exemplo") controle = v1.tipo === "ilustrativo" ? null : controleDoLink(v1.pncp);

	const api = controle ? pncp.get(controle) : null;
	const objeto = (api?.objetoCompra || v1.objeto).replace(/\s+/g, " ").trim();
	const plataforma = v1.plataforma?.nome && v1.plataforma.nome !== "não informada" ? v1.plataforma.nome : null;

	editais.push({
		id,
		numero_controle_pncp: controle,
		orgao_nome: v1.orgao,
		municipio: v1.cidade,
		uf: v1.uf,
		objeto_resumo: RESUMO[v1.slug] ?? resumir(objeto),
		objeto,
		valor_estimado: v1.sigiloso || !v1.valorTotal ? null : v1.valorTotal,
		data_abertura: dataHora(v1.disputa),
		plataforma,
		link_plataforma: plataforma ? v1.plataforma.url : null,
		link_pncp: v1.pncp ?? null,
		modo_disputa: modoDisputa(v1.modo),
		forma_disputa: formaDisputa(v1.forma),
		situacao: SITUACAO[api?.situacaoCompraNome] ?? "divulgada",
		setor_ti: v1.aba !== "fora_nicho",
		atualizado_em: v1.atualizado ? `${v1.atualizado.slice(0, 10)} 00:00:00` : null,
	});

	// Triagem da empresa para este edital (uma por empresa × edital)
	const c = v1.cartao;
	const conferido = c && c.total > 0 && v1.aba !== "fora_nicho" && v1.tipo !== "capa";
	const visto = VISTO_EM[v1.slug] ?? null;
	const coord = COORD[`${v1.cidade}-${v1.uf}`];
	triagens.push({
		id,
		empresa_id: 1,
		edital_id: id,
		aba: v1.aba,
		itens_total: conferido ? c.total : null,
		itens_seus: conferido ? c.ok + c.mesmo_tipo + c.revisao + c.nao_atende : null,
		itens_ok: conferido ? c.ok : null,
		itens_mesmo_tipo: conferido ? c.mesmo_tipo : null,
		itens_revisao: conferido ? c.revisao : null,
		itens_nao_atende: conferido ? c.nao_atende : null,
		motivo_parcial: MOTIVO_PARCIAL[v1.slug] ?? null,
		visto_em: visto,
		mudou_desde_visto: Boolean(visto && v1.atualizado && v1.atualizado.slice(0, 10) > visto.slice(0, 10)),
		analise_profunda_em: ANALISE_PROFUNDA_EM[v1.slug] ?? null,
		distancia_km: coord ? distanciaKm(sede, coord) : 180,
	});
});

gravarJson("empresas", empresas);
gravarJson("editais", editais);
gravarJson("triagens", triagens);
