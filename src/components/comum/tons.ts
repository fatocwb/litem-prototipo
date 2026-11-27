// Cores dos resultados (ok, revisão, não atende...), num lugar só, para todas as peças que mostram resultado:
// linha de edital, legenda, tabela de itens e conferência requisito a requisito.
// Regra (UX-MESTRE): cores de status só para o resultado; primary só para ação e navegação.
// Sempre tokens do tema (success, warning...), nunca cor fixa.
// Para o Laravel: um array no componente Blade (ou em config/litem.php) com as mesmas classes.

export type Tom = "success" | "warning" | "danger" | "info" | "gray";

/** Selo (badge): texto colorido sobre o próprio tom claro, como no padrão Artemis */
export const SELO: Record<Tom, string> = {
	success: "bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-300",
	warning: "bg-warning-50 text-warning-700 dark:bg-warning-500/10 dark:text-warning-300",
	danger: "bg-danger-50 text-danger-700 dark:bg-danger-500/10 dark:text-danger-300",
	info: "bg-info-50 text-info-700 dark:bg-info-500/10 dark:text-info-300",
	gray: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200",
};

/** Ícone solto (✓ ⚠ ✗ ◐) no tom do resultado */
export const ICONE: Record<Tom, string> = {
	success: "text-success-600 dark:text-success-400",
	warning: "text-warning-600 dark:text-warning-400",
	danger: "text-danger-600 dark:text-danger-400",
	info: "text-info-600 dark:text-info-400",
	gray: "text-gray-500 dark:text-gray-400",
};
