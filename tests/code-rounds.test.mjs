// Rondas de código por capa, code-tester una sola vez al final y reintento directo de los fallos de código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SKILL = join(root, ".apm/skills/delivery-workflow/SKILL.md");
const AGENTS = join(root, ".apm/agents");
const TASKS_TEMPLATE = join(root, ".apm/skills/issue-spec/assets/tasks.md");
// El patrón de la línea `Ronda:` del encargo, el mismo de delivery-workflow-encargo.test.mjs.
const RONDA_PATTERN = String.raw`^Ronda:\s+(0|[1-9]|cierre)\s*$`;

const read = (path) => readFileSync(path, "utf8");
const roundsStep = () => read(SKILL).split("2. **Rondas de código:**")[1]?.split("3. **Cierre del bloque:**")[0] ?? "";
const subStep = (rounds, n) => rounds.split(`   ${n}. `)[1]?.split(`   ${n + 1}. `)[0] ?? "";

test("code_tester_entra_solo_en_la_ronda_de_la_ultima_task", () => {
  const rounds = roundsStep();
  assert.ok(rounds, "SKILL debe tener el paso 2 de rondas de código");
  assert.match(rounds, /`code-tester` entra solo en la ronda de la última y prueba todas las rondas juntas/);
  const step2 = subStep(rounds, 2);
  assert.match(step2, /no queda ninguna de `code-developer` sin marcar, lanza un `code-tester` nuevo/);
  assert.match(rounds, /Una task que el paso 5 manda reintentar cuenta como sin marcar hasta su reintento/);
  assert.match(step2, /`--section spec,plan` sin `--round`/);
  assert.match(step2, /Si aún queda alguna, la ronda no lleva `code-tester`/);
  // Una ronda sin code-tester cierra con las comprobaciones de code-developer.
  const step4 = subStep(rounds, 4);
  assert.match(step4, /la ronda no lo lleva y `code-developer` deja pasar sus comprobaciones/);
  assert.match(step4, /la ronda siguiente repite su task con esas comprobaciones/);

  const codeTest = read(join(AGENTS, "code-tester.agent.md"));
  assert.match(codeTest, /\*\*Cuándo actuar:\*\* En la ronda de la última task de `code-developer`/);
  assert.match(codeTest, /read N --section spec,plan`, sin `--round`/);
  assert.doesNotMatch(codeTest, /--round R --audience tests/);
  assert.match(read(TASKS_TEMPLATE), /code-tester entra solo en la ronda de la última task de código/);
});

test("rondas_de_codigo_siguen_por_capa", () => {
  const conceptDev = read(join(AGENTS, "concept-developer.agent.md"));
  const tasks = read(TASKS_TEMPLATE);
  assert.match(conceptDev, /rondas cohesivas por capa arquitectónica o módulo \(objetivo orientativo de 2 a 5 rondas de código por issue\)/);
  assert.match(tasks, /rondas cohesivas por capa arquitectónica o módulo/);
  assert.doesNotMatch(conceptDev, /rondas por dependencia/);
  const codeTasks = tasks.split(/^(?=- \[ \] \*\*TASK-)/m).filter((block) => /\*\*Agente:\*\* `code-developer`/.test(block));
  assert.ok(codeTasks.length >= 2, "la plantilla mantiene una task de code-developer por ronda");
});

test("fallo_de_codigo_vuelve_a_code_developer_de_su_task", () => {
  const rounds = roundsStep();
  const step5 = subStep(rounds, 5);
  assert.match(step5, /Si todas son de `código`, las rondas siguientes son reintentos sin `concept-developer`: una por cada task que señalan, en el orden del plan, y `code-tester` vuelve a entrar en la última/);
  assert.match(step5, /Si alguna es de `spec` o no trae tipo, lanza `concept-developer`/);
  const step1 = subStep(rounds, 1);
  assert.match(step1, /en un reintento, con la siguiente de las que señalan las comprobaciones fallidas/);
  assert.match(step1, /`Ronda del plan: R`/);
  assert.match(subStep(rounds, 3), /cada una con su tipo \(`código` o `spec`\) y, las de `código`, con su task/);

  const codeTest = read(join(AGENTS, "code-tester.agent.md"));
  assert.match(codeTest, /`código` si el código no cumple un requisito claro de la spec/);
  assert.match(codeTest, /`spec` si la spec es ambigua, se contradice o no cubre el caso/);
  assert.match(codeTest, /Si dudas, o no sabes qué task la causa, `spec`/);
  assert.match(codeTest, /las de `código`, con la task de `code-developer` cuyo código falla/);
  assert.match(read(join(AGENTS, "concept-developer.agent.md")), /De una ronda de código te llegan solo las que `code-tester` marca como `spec` \(o sin tipo\)/);

  // Ronda del plan es solo para code-developer y no casa con el patrón de Ronda del bloque fijo.
  assert.match(read(SKILL), /la primera línea tras el bloque del encargo de `code-developer` es `Ronda del plan: R`/);
  assert.match(read(join(AGENTS, "code-developer.agent.md")), /`R` es la línea `Ronda del plan:` del encargo si la trae, y si no, la línea `Ronda:`/);
  assert.doesNotMatch("Ronda del plan: 1", new RegExp(RONDA_PATTERN, "m"));
});
