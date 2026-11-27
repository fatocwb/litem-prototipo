// Porteiro da pasta ../shuffle-dashboard-uis (SÓ LEITURA).
//
// O Claude Code roda este arquivo ANTES de cada ferramenta que pode escrever
// (Edit, Write, NotebookEdit, Bash e PowerShell), configurado em .claude/settings.json.
// Ele recebe a chamada em JSON pela entrada padrão e responde "deny" (negado) quando
// a chamada escreveria dentro da pasta das UIs. Ler e copiar DE lá para cá continua liberado.
//
// Camadas da proteção:
//   1. settings.json › permissions.deny "Edit(...)": barra Edit/Write/NotebookEdit na pasta.
//   2. Este porteiro: repete a barreira das ferramentas de arquivo e cobre o terminal
//      (rm, mv, >, sed -i, git commit/pull, npm, node...), que as regras de permissão não cobrem.
//
// É uma proteção contra engano, não contra quem quer burlar de propósito.
// Teste: node .claude/hooks/testar-proteger-shuffle.mjs

import { readFileSync } from "node:fs";

const PASTA = "shuffle-dashboard-uis";

// ── ajudantes ────────────────────────────────────────────────────────────────

function negar(motivo) {
	process.stdout.write(
		JSON.stringify({
			hookSpecificOutput: {
				hookEventName: "PreToolUse",
				permissionDecision: "deny",
				permissionDecisionReason:
					`A pasta ${PASTA} é SÓ LEITURA (regra do CLAUDE.md). ${motivo} ` +
					`Para usar um componente, leia lá e copie para dentro do litem-prototipo.`,
			},
		}),
	);
	process.exit(0);
}

// Caminho em minúsculas e com barras "/", para comparar no Windows e no Linux.
const normalizar = (s) => String(s ?? "").replace(/\\/g, "/").toLowerCase();
const citaPasta = (s) => normalizar(s).includes(PASTA);
// Caminho relativo = não começa com / ~ $ nem com letra de disco (C:).
const relativo = (p) => p !== "" && !/^([/~$]|[a-z]:)/i.test(p);
const tirarAspas = (s) => s.replace(/^['"]+|['"]+$/g, "");

// ── entrada ──────────────────────────────────────────────────────────────────

let entrada;
try {
	entrada = JSON.parse(readFileSync(0, "utf8"));
} catch {
	process.exit(0); // sem JSON válido: não decide nada
}

const ferramenta = entrada.tool_name;
const dados = entrada.tool_input ?? {};

// 1) Ferramentas de arquivo: basta o caminho citar a pasta.
if (["Edit", "Write", "MultiEdit", "NotebookEdit"].includes(ferramenta)) {
	const caminho = dados.file_path ?? dados.notebook_path;
	if (citaPasta(caminho)) negar(`Tentativa de ${ferramenta} em ${caminho}.`);
	process.exit(0);
}

if (ferramenta !== "Bash" && ferramenta !== "PowerShell") process.exit(0);

// 2) Terminal.
const comandoOriginal = String(dados.command ?? "");
let dentro = citaPasta(entrada.cwd); // o terminal já está dentro da pasta?

// Atalho: o comando nem cita a pasta e não estamos nela → liberado.
if (!dentro && !citaPasta(comandoOriginal)) process.exit(0);

// Escrita direta por .NET no PowerShell ([IO.File]::WriteAllText etc.).
if (/\[(system\.)?io\.(file|directory)\]::(write|append|delete|move|copy|create|replace)/i.test(comandoOriginal)) {
	negar("Comando grava arquivo pelo .NET citando a pasta.");
}

// Troca o miolo de cada texto entre aspas por "x" (mesmo tamanho). Assim os símbolos
// > ; | && dentro de aspas (HTML, mensagem de commit) não são confundidos com comandos.
function mascarar(txt) {
	let saida = "";
	let aspa = null;
	for (let i = 0; i < txt.length; i++) {
		const c = txt[i];
		if (aspa) {
			if (c === aspa) {
				aspa = null;
				saida += c;
			} else if (aspa === '"' && c === "\\" && i + 1 < txt.length) {
				saida += "xx";
				i++;
			} else saida += "x";
		} else if (c === "'" || c === '"') {
			aspa = c;
			saida += c;
		} else saida += c;
	}
	return saida;
}

let bruto = comandoOriginal;
let mascara = mascarar(bruto);

// Tira o corpo dos heredocs (cat <<'EOF' ... EOF): é texto, não comando.
for (;;) {
	const m = /<<<?/.exec(mascara);
	if (!m) break;
	const apos = m.index + m[0].length;
	const fimLinha = bruto.indexOf("\n", apos);
	let corte = fimLinha; // por padrão não tira nada (ex.: <<< "texto")
	const nome = m[0] === "<<" ? /^-?[ \t]*['"]?(\w+)/.exec(bruto.slice(apos)) : null;
	if (nome && fimLinha !== -1) {
		const fim = new RegExp(`\\n[ \\t]*${nome[1]}[ \\t]*(?=\\n|$)`).exec(bruto.slice(fimLinha));
		corte = fim ? fimLinha + fim.index + fim[0].length : bruto.length;
	}
	// apaga o operador << e o corpo (da quebra de linha até a linha de fechamento)
	bruto =
		bruto.slice(0, m.index) + " ".repeat(m[0].length) +
		(fimLinha === -1 ? bruto.slice(apos) : bruto.slice(apos, fimLinha) + bruto.slice(corte));
	mascara = mascarar(bruto);
}

// Separa em trechos nos operadores && || ; | & e quebra de linha (fora das aspas).
function trechos() {
	const lista = [];
	let inicio = 0;
	for (let i = 0; i < mascara.length; i++) {
		const c = mascara[i];
		const dois = mascara.slice(i, i + 2);
		let tam = 0;
		if (dois === "&&" || dois === "||") tam = 2;
		else if (c === ";" || c === "\n" || c === "|") tam = 1;
		else if (c === "&" && mascara[i - 1] !== ">" && mascara[i + 1] !== ">") tam = 1;
		if (tam) {
			lista.push([inicio, i]);
			inicio = i + tam;
			i += tam - 1;
		}
	}
	lista.push([inicio, mascara.length]);
	return lista.map(([a, b]) => ({ bruto: bruto.slice(a, b), mascara: mascara.slice(a, b) }));
}

// Palavras de um trecho (respeitando aspas).
function palavras(t) {
	const lista = [];
	const re = /\S+/g;
	let m;
	while ((m = re.exec(t.mascara))) lista.push(tirarAspas(t.bruto.slice(m.index, m.index + m[0].length)));
	return lista;
}

const ESCREVE = new Set([
	// Linux / Git Bash
	"rm", "rmdir", "mv", "mkdir", "touch", "tee", "ln", "chmod", "chown", "chgrp", "truncate", "dd",
	"shred", "unzip", "tar", "7z", "patch", "install",
	// cmd do Windows
	"del", "erase", "rd", "ren", "rename", "move", "md",
	// PowerShell (nome completo e apelido)
	"remove-item", "ri", "move-item", "mi", "rename-item", "rni", "new-item", "ni", "set-content", "sc",
	"add-content", "ac", "out-file", "clear-content", "clc", "set-item", "si", "clear-item", "cli",
	"tee-object", "export-csv", "expand-archive", "compress-archive",
]);
const COPIA = new Set(["cp", "copy", "cpi", "copy-item", "rsync", "robocopy", "xcopy", "scp"]);
const PROGRAMA = new Set([
	"node", "npm", "npx", "pnpm", "yarn", "bun", "deno", "python", "python3", "py", "pip", "perl", "ruby",
	"php", "composer", "bash", "sh", "zsh", "pwsh", "powershell", "cmd", "make", "astro", "vite", "tsx",
	"curl", "wget", "invoke-webrequest", "iwr", "start-process", "code",
]);
const GIT_LEITURA = new Set([
	"status", "log", "show", "diff", "ls-files", "ls-tree", "grep", "blame", "rev-parse", "describe",
	"shortlog", "cat-file", "reflog", "ls-remote", "check-ignore", "help", "version", "whatchanged",
	"rev-list", "name-rev", "show-ref", "for-each-ref", "count-objects", "var", "merge-base",
]);
const PULAR = new Set(["sudo", "command", "exec", "time", "nice", "nohup", "xargs", "&", "!", "then", "do", "else", "{", "("]);

const toca = (p) => citaPasta(p) || (dentro && relativo(p));
const semOpcao = (lista) => lista.filter((a) => !a.startsWith("-"));

for (const t of trechos()) {
	let ps = palavras(t);
	// pula prefixos (VAR=1, sudo, xargs...) e parênteses do começo
	while (ps.length && (PULAR.has(ps[0]) || /^\w+=/.test(ps[0]))) ps.shift();
	if (!ps.length) continue;
	ps[0] = ps[0].replace(/^[({$]+/, "");
	const verbo = normalizar(ps[0]).split("/").pop().replace(/\.exe$/, "");
	const args = ps.slice(1);

	// Redirecionamento: > arquivo, >> arquivo, 2> arquivo, *> arquivo
	const reSeta = />+\|?/g;
	let s;
	while ((s = reSeta.exec(t.mascara))) {
		const antes = t.mascara[s.index - 1];
		if (antes === "-" || antes === "=") continue; // -> ou =>
		const depois = t.mascara.slice(s.index + s[0].length);
		if (depois.startsWith("&")) continue; // 2>&1, >&2
		const alvo = /^\s*(\S+)/.exec(depois);
		if (!alvo) continue;
		const ini = s.index + s[0].length + alvo[0].length - alvo[1].length;
		const arquivo = tirarAspas(t.bruto.slice(ini, ini + alvo[1].length));
		if (/^(\/dev\/null|\$null|nul)$/i.test(arquivo)) continue;
		if (toca(arquivo)) negar(`Redirecionamento (>) grava em ${arquivo}.`);
	}

	// cd: acompanha se o terminal entrou na pasta
	if (["cd", "pushd", "chdir", "set-location", "sl", "push-location"].includes(verbo)) {
		const destino = semOpcao(args)[0];
		if (destino === undefined) dentro = false;
		else if (citaPasta(destino)) dentro = true;
		else if (!relativo(destino)) dentro = false;
		continue;
	}

	const argsTocam = () => semOpcao(args).some(toca) || (dentro && semOpcao(args).length === 0);

	if (ESCREVE.has(verbo) && argsTocam()) negar(`O comando "${verbo}" altera arquivos lá.`);
	if (PROGRAMA.has(verbo) && (dentro || args.some(citaPasta))) negar(`"${verbo}" pode gravar arquivos lá.`);

	if (verbo === "sed" || verbo === "awk") {
		const noLugar = args.some((a) => /^-[a-z]*i/i.test(a) || a === "--in-place" || a.startsWith("--in-place="));
		if (noLugar && argsTocam()) negar(`"${verbo} -i" edita arquivos lá.`);
	}
	if (verbo === "find" && args.some((a) => ["-delete", "-exec", "-execdir", "-ok", "-okdir", "-fprint"].includes(a)) && argsTocam()) {
		negar('"find" com -delete/-exec pode alterar arquivos lá.');
	}

	if (COPIA.has(verbo)) {
		const livres = semOpcao(args);
		let destino;
		const iDest = args.findIndex((a) => /^-(dest|t$)/i.test(a));
		const alvo = args.find((a) => a.startsWith("--target-directory="));
		if (iDest !== -1) destino = args[iDest + 1];
		else if (alvo) destino = alvo.split("=")[1];
		else if (["robocopy", "xcopy", "copy-item", "cpi"].includes(verbo)) destino = livres[1];
		else destino = livres.length > 1 ? livres[livres.length - 1] : undefined;
		if (destino === undefined ? dentro : toca(destino)) negar(`"${verbo}" copiaria arquivos PARA lá (${destino ?? "pasta atual"}).`);
	}

	if (verbo === "git") {
		let i = 0;
		let caminho;
		while (i < args.length && args[i].startsWith("-")) {
			if (args[i] === "-C") caminho = args[++i];
			else if (/^--(git-dir|work-tree)=/.test(args[i])) caminho = args[i].split("=")[1];
			else if (args[i] === "-c") i++;
			i++;
		}
		const sub = args[i];
		const resto = args.slice(i + 1);
		const gitToca = caminho !== undefined ? toca(caminho) : dentro;
		const soLista =
			(["branch", "tag", "remote", "stash", "config", "worktree"].includes(sub) &&
				resto.every((a) => ["-a", "-r", "-v", "-vv", "--list", "-l", "list", "--get", "--get-all", "--show-origin"].includes(a) || a.startsWith("--format"))) ||
			(sub === "config" && resto.some((a) => a.startsWith("--get") || a === "--list" || a === "-l"));
		if (gitToca && sub && !GIT_LEITURA.has(sub) && !soLista) negar(`"git ${sub}" altera o repositório de lá.`);
	}
}

process.exit(0);
