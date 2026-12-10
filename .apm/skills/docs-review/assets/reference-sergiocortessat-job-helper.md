# Referencia: README en sergiocortessat/job-helper

Proyecto de referencia: <https://github.com/sergiocortessat/job-helper>.

La plantilla `README.template.md` sigue la forma de su `README.md` (commit consultado al diseñar la skill).

## Secciones de nivel `##`

| Sección | Uso |
| --- | --- |
| *(párrafo tras el título)* | Qué es el repo, para quién y cómo se ejecuta (una o dos frases). |
| `## Requisitos` | Herramientas, runtime, servicios externos; enlaces a instalación oficial. |
| `## Arranque` | Puesta en marcha en orden; subpasos con `###` (entorno, servicios, `.env`, datos locales, sesiones manuales…). |
| `## Lanzar el día` | Uso habitual tras el arranque; remite a `docs/USAGE.md` y `docs/COMMANDS.md` si existen. |
| `## Cuando algo falla` | Tabla breve código → acción, o enlace a la tabla completa en `docs/USAGE.md`. |
| `## Documentación` | Lista de enlaces a `docs/*.md` y `AGENTS.md` con una línea de propósito cada uno. |
| `## Desarrollo con agentes` | `AGENTS.md`, paquete APM en `apm.yml`, rama de integración y enlace a calidad en `docs/COMMANDS.md`. |

## Detalles de estilo (del README de referencia)

- Tablas markdown para variables de entorno y códigos de error.
- Bloques `> **Aviso**` para riesgos legales, términos de terceros o datos sensibles (LangSmith, LinkedIn, etc.) cuando aplique.
- Comandos en fences con el gestor real del repo (`uv`, `docker compose`, scripts en `scripts/`).
- No duplicar en el README el texto largo de `docs/USAGE.md`; enlazarlo.
- La licencia SPDX y el texto completo viven en `LICENSE` y `NOTICE`; el README no necesita sección `## Licencia` salvo que el equipo quiera una línea al pie (fork, autor upstream).

## Otros ficheros de raíz (aTempo / Venturars)

`NOTICE`, `LICENSE`, `docs/CONTRIBUTING.md` y documentos opcionales siguen `reference-venturars-atempo.md`.