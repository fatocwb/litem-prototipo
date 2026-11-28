// Contas do catálogo usadas pelas páginas Meu Catálogo e família (que fazem o papel do controller).
// No Laravel: métodos do model Produto (ex.: $produto->ficha()) ou um service.
import camposMinimos from "@data/tabelas/campos_minimos.json";
import conferencias from "@data/tabelas/conferencias.json";
import itens from "@data/tabelas/itens.json";

type Produto = Record<string, unknown> & { id: number; tipo_governo: string };
type Campo = (typeof camposMinimos)[number];

/** Os campos mínimos do tipo do produto, na ordem da ficha */
export const camposDoTipo = (tipo: string): Campo[] => camposMinimos.filter((c) => c.tipo_governo === tipo).sort((a, b) => a.ordem - b.ordem);

/** O campo está preenchido? (lista vazia conta como vazio) */
export function preenchido(p: Produto, coluna: string) {
	const v = p[coluna];
	return Array.isArray(v) ? v.length > 0 : v !== null && v !== undefined && v !== "";
}

/**
 * "Ficha X% completa", priorizando os campos mais pedidos nos editais (PEDIDO de 27/11): cada campo pesa
 * 1 + o número de itens dos editais que pedem esse campo. Assim, faltar "Núcleos" (pedido em 6 itens)
 * pesa mais do que faltar "Tela" (pedido em nenhum).
 * Devolve a porcentagem e os campos que faltam, do mais pedido para o menos pedido.
 */
export function ficha(p: Produto) {
	const campos = camposDoTipo(p.tipo_governo);
	const peso = (c: Campo) => 1 + c.itens_que_pedem;
	const total = campos.reduce((s, c) => s + peso(c), 0);
	const cheio = campos.filter((c) => preenchido(p, c.coluna)).reduce((s, c) => s + peso(c), 0);
	const faltam = campos.filter((c) => !preenchido(p, c.coluna)).sort((a, b) => b.itens_que_pedem - a.itens_que_pedem);
	return { porcentagem: total ? Math.round((cheio / total) * 100) : 100, faltam };
}

const editalDoItem = new Map(itens.map((i) => [i.id, i.edital_id]));

/** Ids dos editais em que o produto atende (✓) pelo menos um item */
export function editaisCompativeis(produtoId: number) {
	return [...new Set(conferencias.filter((c) => c.produto_id === produtoId && c.resultado === "ok").map((c) => editalDoItem.get(c.item_id)!))];
}

export const DISPONIBILIDADE: Record<string, string> = { em_estoque: "Em estoque", sob_encomenda: "Sob encomenda" };
