// Ícones, cores e textos dos resultados, usados pelas páginas (que fazem o papel do controller).
// Ficam aqui para a lista de editais e o detalhe do edital falarem igual.
// No Laravel: um helper (app/Support/Resultado.php) ou constantes no model.
//
// Regra de montagem 4: resultado sempre com ícone + texto, nunca só cor.
// "\uFE0E" depois do ⚠ faz o navegador mostrar o ⚠ como texto, não como emoji colorido.
import type { Tom } from "@components/comum/tons";
import type { ParteLegenda } from "@components/comum/LegendaResultado.astro";

interface Visual {
	tom: Tom;
	icone: string;
	/** Nome no singular: "Compatível" */
	nome: string;
}

/** Resultado do edital, pela aba da triagem */
export const RESULTADO_ABA: Record<string, Visual> = {
	compativeis: { tom: "success", icone: "✓", nome: "Compatível" },
	revisao: { tom: "warning", icone: "⚠︎", nome: "Revisão necessária" },
	parcial: { tom: "info", icone: "◔", nome: "Parcial" },
};

/** Resultado de um item ou de um requisito (conferencias.resultado e requisitos.resultado) */
export const RESULTADO_ITEM: Record<string, Visual & { plural: string }> = {
	ok: { tom: "success", icone: "✓", nome: "Compatível", plural: "compatíveis" },
	mesmo_tipo: { tom: "gray", icone: "◐", nome: "Mesmo tipo, confira", plural: "do mesmo tipo, confira" },
	revisao: { tom: "warning", icone: "⚠︎", nome: "Revisão", plural: "em revisão" },
	nao_atende: { tom: "danger", icone: "✗", nome: "Não atende", plural: "não atendem" },
	fora_catalogo: { tom: "gray", icone: "–", nome: "Você não vende", plural: "que você não vende" },
};

interface Contagens {
	itens_total: number | null;
	itens_seus: number | null;
	itens_ok: number | null;
	itens_mesmo_tipo: number | null;
	itens_revisao: number | null;
	itens_nao_atende: number | null;
}

/** "Você pode disputar 8 de 10 itens" ("seus" = ✓ + ◐ + ⚠; DECISÃO de 27/11) */
export const textoPodeDisputar = (t: Contagens) => `Você pode disputar ${t.itens_seus} de ${t.itens_total} ${t.itens_total === 1 ? "item" : "itens"}`;

/** Legenda "7 ✓ · 1 ◐ · 1 ⚠". O ✗ (não atende) só entra no detalhe do edital. */
export function legendaDaTriagem(t: Contagens, comNaoAtende = false): ParteLegenda[] {
	const partes: [number | null, string][] = [
		[t.itens_ok, "ok"],
		[t.itens_mesmo_tipo, "mesmo_tipo"],
		[t.itens_revisao, "revisao"],
		...(comNaoAtende ? ([[t.itens_nao_atende, "nao_atende"]] as [number | null, string][]) : []),
	];
	return partes
		.filter(([quantidade]) => (quantidade ?? 0) > 0)
		.map(([quantidade, r]) => ({ quantidade: quantidade!, icone: RESULTADO_ITEM[r].icone, tom: RESULTADO_ITEM[r].tom, nome: RESULTADO_ITEM[r].plural }));
}
