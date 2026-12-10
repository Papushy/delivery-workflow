# Referencia: documentación en venturars/aTempo

Proyecto de referencia: <https://github.com/venturars/aTempo>.

## Raíz

| Fichero | Uso en aTempo |
| --- | --- |
| `README.md` | Qué es el repo, arranque, tabla «Qué hay», instalación, y tabla final «Documentación» con enlaces. |
| `LICENSE` | Apache 2.0 (texto completo). |
| `NOTICE` | Tres líneas: nombre, copyright con «y los colaboradores de …», URL del repo. |
| `AGENTS.md` | Manual de agentes (fuera de alcance de `write`; `setup-constitution`). |
| `principles.md` | Visión de producto (opcional; no lo crea `docs-review` por defecto). |

## En `docs/`

| Fichero | Uso |
| --- | --- |
| `docs/CONTRIBUTING.md` | Contribución completa (no suele haber `CONTRIBUTING.md` en raíz). |
| `docs/CONSTITUTION.md`, `ARCHITECTURE.md`, `STYLE.md`, … | Constitución y modelo (otras skills). |

## Lo que aTempo no exige en raíz

- `CHANGELOG.md` / `CHANGES.md`
- `SECURITY.md`
- `CODE_OF_CONDUCT.md`

Trátalos como **opcionales** salvo que el equipo los pida.

## README

La estructura y el tono del README siguen [sergiocortessat/job-helper](https://github.com/sergiocortessat/job-helper); ver `reference-sergiocortessat-job-helper.md`. Incluye la sección «Documentación» con lista de enlaces a `docs/CONTRIBUTING.md`, `AGENTS.md` y los `docs/*.md` relevantes.

## CONTRIBUTING (en `docs/`)

Estructura habitual: Contexto → Reglas → Qué cambios se aceptan → Cómo se escribe la issue → Flujo → Comprobaciones → Convenciones de commits → Cómo se escribe el código → Licencia (Apache + NOTICE).