// Teste do porteiro da pasta shuffle-dashboard-uis (proteger-shuffle.mjs).
// Rodar:  node .claude/hooks/testar-proteger-shuffle.mjs
// Cada caso simula uma chamada do Claude Code e confere se o porteiro barra ou deixa passar.

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const pastaHooks = path.dirname(fileURLToPath(import.meta.url));
const porteiro = path.join(pastaHooks, "proteger-shuffle.mjs");
const PROJETO = path.resolve(pastaHooks, "..", ".."); // litem-prototipo
const SHUFFLE = path.resolve(PROJETO, "..", "shuffle-dashboard-uis");

// [esperado, ferramenta, entrada, pasta atual]
const casos = [
	// ── deve BARRAR ──
	["barra", "Write", { file_path: `${SHUFFLE}\\teste.txt` }],
	["barra", "Edit", { file_path: "C:/Users/fabio/Downloads/titem/shuffle-dashboard-uis/README.md" }],
	["barra", "NotebookEdit", { notebook_path: "../shuffle-dashboard-uis/x.ipynb" }],
	["barra", "Bash", { command: "echo oi > ../shuffle-dashboard-uis/teste.txt" }],
	["barra", "Bash", { command: "echo oi >> '../shuffle-dashboard-uis/README.md'" }],
	["barra", "Bash", { command: "rm -rf ../shuffle-dashboard-uis/temas" }],
	["barra", "Bash", { command: "cd ../shuffle-dashboard-uis && rm README.md" }],
	["barra", "Bash", { command: "cd ../shuffle-dashboard-uis && git pull" }],
	["barra", "Bash", { command: "git -C ../shuffle-dashboard-uis commit -am x" }],
	["barra", "Bash", { command: "git -C ../shuffle-dashboard-uis checkout -- ." }],
	["barra", "Bash", { command: "sed -i 's/a/b/' ../shuffle-dashboard-uis/temas/artemis.css" }],
	["barra", "Bash", { command: "cp src/x.css ../shuffle-dashboard-uis/temas/" }],
	["barra", "Bash", { command: "mv ../shuffle-dashboard-uis/a.md ../shuffle-dashboard-uis/b.md" }],
	["barra", "Bash", { command: "touch ../shuffle-dashboard-uis/novo.md" }],
	["barra", "Bash", { command: "cd ../shuffle-dashboard-uis && npm install" }],
	["barra", "Bash", { command: "node ../shuffle-dashboard-uis/scripts/catalog-shuffle.js" }],
	["barra", "Bash", { command: "find ../shuffle-dashboard-uis -name '*.bak' -delete" }],
	["barra", "Bash", { command: "cat src/a.css | tee ../shuffle-dashboard-uis/a.css" }],
	["barra", "Bash", { command: "rm README.md" }, SHUFFLE],
	["barra", "PowerShell", { command: "Set-Content -Path ..\\shuffle-dashboard-uis\\x.txt -Value oi" }],
	["barra", "PowerShell", { command: "Remove-Item -Recurse ..\\shuffle-dashboard-uis\\temas" }],
	["barra", "PowerShell", { command: "Copy-Item src\\x.css -Destination ..\\shuffle-dashboard-uis\\temas\\" }],
	["barra", "PowerShell", { command: "'oi' | Out-File C:\\Users\\fabio\\Downloads\\titem\\shuffle-dashboard-uis\\x.txt" }],
	["barra", "PowerShell", { command: "[IO.File]::WriteAllText('..\\shuffle-dashboard-uis\\x.txt', 'oi')" }],
	// ── deve DEIXAR PASSAR ──
	["passa", "Write", { file_path: `${PROJETO}\\src\\styles\\temas\\artemis.css` }],
	["passa", "Edit", { file_path: `${PROJETO}\\CLAUDE.md` }],
	["passa", "Bash", { command: "cat ../shuffle-dashboard-uis/README.md" }],
	["passa", "Bash", { command: "grep -n '<div class=\"x\">' ../shuffle-dashboard-uis/catalogo-molde-ui.md" }],
	["passa", "Bash", { command: "cd ../shuffle-dashboard-uis && sed -n '1,20p' README.md | head -5" }],
	["passa", "Bash", { command: "cp ../shuffle-dashboard-uis/temas/artemis.css src/styles/temas/artemis.css" }],
	["passa", "Bash", { command: "cp -r ../shuffle-dashboard-uis/core-assets/artemis-assets public/" }],
	["passa", "Bash", { command: "sed -n '7,300p' ../shuffle-dashboard-uis/catalogo/x.md > /tmp/x.md 2>/dev/null" }],
	["passa", "Bash", { command: "git -C ../shuffle-dashboard-uis status --porcelain && git -C ../shuffle-dashboard-uis log --oneline -3" }],
	["passa", "Bash", { command: "git commit -m \"Regra: shuffle-dashboard-uis só leitura; > nada\"" }],
	["passa", "Bash", { command: "git commit -m \"$(cat <<'EOF'\nCopy ../shuffle-dashboard-uis/temas para o projeto\nrm ../shuffle-dashboard-uis nada\nEOF\n)\"" }],
	["passa", "Bash", { command: "ls -la ../shuffle-dashboard-uis/temas" }],
	["passa", "Bash", { command: "npm run build" }],
	["passa", "PowerShell", { command: "Get-Content ..\\shuffle-dashboard-uis\\README.md -TotalCount 5" }],
	["passa", "PowerShell", { command: "Copy-Item ..\\shuffle-dashboard-uis\\temas\\artemis.css -Destination src\\styles\\temas\\" }],
];

let falhas = 0;
for (const [esperado, ferramenta, tool_input, cwd = PROJETO] of casos) {
	const r = spawnSync(process.execPath, [porteiro], {
		input: JSON.stringify({ tool_name: ferramenta, tool_input, cwd }),
		encoding: "utf8",
	});
	const barrou = r.stdout.includes('"deny"');
	const ok = (esperado === "barra") === barrou;
	if (!ok) falhas++;
	const texto = tool_input.command ?? tool_input.file_path ?? tool_input.notebook_path;
	console.log(`${ok ? "OK  " : "ERRO"} ${barrou ? "barrou" : "passou"}  ${ferramenta.padEnd(12)} ${texto.replace(/\n/g, "⏎").slice(0, 90)}${cwd !== PROJETO ? "  (dentro da pasta)" : ""}`);
	if (r.stderr) console.log("     stderr:", r.stderr.trim());
}
console.log(`\n${casos.length - falhas} de ${casos.length} casos certos.`);
process.exit(falhas ? 1 : 0);
