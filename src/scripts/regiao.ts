// "Onde você atende?": as opções de região, iguais no Primeiro acesso e em Configurações.
// O valor fica em empresas.atende_em (e os estados, em empresas.atende_ufs).
// No Laravel: um enum (app/Enums/AtendeEm.php) com os mesmos valores.

export function opcoesRegiao(cidade: string, uf: string) {
	return [
		{ valor: "cidade", nome: `Só ${cidade}`, descricao: "Os editais da sua cidade." },
		{ valor: "raio_50", nome: `Até 50 km de ${cidade}`, descricao: "A sua cidade e as vizinhas." },
		{ valor: "raio_100", nome: `Até 100 km de ${cidade}`, descricao: "Onde dá para entregar no mesmo dia." },
		{ valor: "estado", nome: `Todo o estado (${uf})`, descricao: "Todos os municípios e órgãos do estado." },
		{ valor: "estados", nome: "Estados que eu escolher", descricao: "Marque os estados logo abaixo." },
		{ valor: "brasil", nome: "Brasil inteiro", descricao: "Todos os pregões de TI do país." },
	];
}

export const UFS = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"];
