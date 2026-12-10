// Rondas de código por dependencia y reintento directo de los fallos de código, sin concept-developer.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SKILL = join(root, ".apm/skills/delivery-workflow/SKILL.md");
const AGENTS = join(root, ".apm/agents");
// El patrón de la línea `Ronda:` del encargo, el mismo de delivery-workflow-encargo.test.mjs.
const RONDA_PATTERN = String.raw`^Ronda:\s+(0|[1-9]|cierre)\s*$`;
const TASKS_TEMPLATE = join(root, ".apm/skills/issue-spec/assets/tasks.md");
const PLAN_TEMPLATE = join(root, ".apm/skills/issue-spec/assets/plan.md");

test("rondas_por_dependencia_en_concept_developer_y_plantillas", () => {
  const conceptDev = readFileSync(join(AGENTS, "concept-developer.agent.md"), "utf8");
  const tasks = readFileSync(TASKS_TEMPLATE, "utf8");
  const plan = readFileSync(PLAN_TEMPLATE, "utf8");
  assert.match(conceptDev, /rondas por dependencia \(objetivo orientativo de 1 o 2 rondas de código por issue\)/);
  assert.match(conceptDev, /necesita la anterior implementada y probada/);
  assert.doesNotMatch(conceptDev, /2 a 5 rondas/);
  assert.match(tasks, /rondas por dependencia \(objetivo orientativo de 1 o 2 rondas/);
  assert.doesNotMatch(tasks, /2 a 5 rondas/);
  assert.match(plan, /una ronda de código por defecto/);

  // Una sola task de code-developer en la plantilla, en la ronda 1.
  const codeTasks = tasks.split(/^(?=- \[ \] \*\*TASK-)/m).filter((block) => /\*\*Agente:\*\* `code-developer`/.test(block));
  assert.equal(codeTasks.length, 1, "la plantilla trae una sola task de code-developer");
  assert.match(codeTasks[0], /\*\*Ronda:\*\* 1/);
  assert.match(codeTasks[0], /manejo de errores y los casos de borde/);
  // Ids consecutivos desde TASK-01.
  const ids = [...tasks.matchAll(/\*\*(TASK-\d+):\*\*/g)].map((m) => m[1]);
  assert.deepEqual(ids, ids.map((_, i) => `TASK-${String(i + 1).padStart(2, "0")}`));
});

test("fallo_de_codigo_vuelve_a_code_developer_sin_concept_developer", () => {
  const skill = readFileSync(SKILL, "utf8");
  const codeTest = readFileSync(join(AGENTS, "code-tester.agent.md"), "utf8");
  const conceptDev = readFileSync(join(AGENTS, "concept-developer.agent.md"), "utf8");
  const rounds = skill.split("2. **Rondas de código:**")[1]?.split("3. **Cierre del bloque:**")[0] ?? "";
  assert.ok(rounds, "SKILL debe tener el paso 2 de rondas de código");
  const step5 = rounds.split("   5. ")[1] ?? "";
  assert.match(step5, /todas las comprobaciones fallidas son de `código`, la ronda siguiente es un reintento de la misma task \(paso 2\.1\), sin `concept-developer`/);
  assert.match(step5, /Si alguna es de `spec` o no trae tipo, lanza `concept-developer`/);
  const step1 = rounds.split("   1. ")[1]?.split("   2. ")[0] ?? "";
  assert.match(step1, /reintento de la misma task/);
  assert.match(step1, /`Ronda del plan: R`/);
  assert.match(step1, /comprobaciones fallidas/);
  const step3 = rounds.split("   3. ")[1]?.split("   4. ")[0] ?? "";
  assert.match(step3, /cada una con su tipo \(`código` o `spec`\)/);

  assert.match(codeTest, /`código` si el código no cumple un requisito claro de la spec/);
  assert.match(codeTest, /`spec` si la spec es ambigua, se contradice o no cubre el caso/);
  assert.match(codeTest, /Si dudas, `spec`/);
  assert.match(codeTest, /cada una con su tipo \(`código` o `spec`\)/);
  assert.match(conceptDev, /\*\*Comprobación fallida de `spec`:\*\*/);
});

test("ronda_del_plan_en_code_developer_y_code_tester", () => {
  const skill = readFileSync(SKILL, "utf8");
  assert.match(skill, /la primera línea tras el bloque es `Ronda del plan: R`/);
  for (const file of ["code-developer.agent.md", "code-tester.agent.md"]) {
    const text = readFileSync(join(AGENTS, file), "utf8");
    assert.match(text, /`R` es la línea `Ronda del plan:` del encargo si la trae, y si no, la línea `Ronda:`/, `${file}: R sale de Ronda del plan si el encargo la trae`);
    assert.match(text, /Si es un reintento, tras el bloque trae `Ronda del plan: R`/, `${file}: reconoce el reintento`);
  }
  // El bloque fijo no cambia: Ronda del plan no casa con el patrón de Ronda.
  assert.doesNotMatch("Ronda del plan: 1", new RegExp(RONDA_PATTERN, "m"));
});
