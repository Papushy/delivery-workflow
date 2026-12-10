## Tasks

<!--
  Cada task lleva el agente que la ejecuta. Una ronda implementa una sola task de código.
  Agrupa las tasks de código en rondas por dependencia (objetivo orientativo de 1 o 2 rondas
  de código por issue): todo el código que se puede implementar y probar junto va en la misma
  ronda, aunque toque varias capas o módulos. Abre otra ronda solo cuando una parte necesita
  la anterior implementada y probada, como una migración antes del código que la usa.
  Cada task de código indica «- **Ronda:** N» (coincidente con «### Ronda N» del plan).
  El linter y el formateador van dentro de cada task de código.
  El orquestador marca las tasks de code-developer y code-tester cuando su ronda pasa,
  y las de concept-developer y concept-tester cuando pasa el cierre del bloque.
  TASK-01: el agente solo lee su bloque (`read N --task TASK-01`) y ejecuta la suite, sin spec ni plan completos.
-->

### Fase 1: Preparación

- [ ] **TASK-01:** Ejecutar la suite de tests actual para conocer el estado de partida
  - **Agente:** `code-tester`
  - **Ronda:** 0

### Fase 2: Implementación

- [ ] **TASK-02:** Modificar o crear la lógica técnica definida en el plan, con el manejo de errores y los casos de borde de la spec
  - **Agente:** `code-developer`
  - **Ronda:** 1
- [ ] **TASK-03:** Al cerrar el bloque, actualizar la documentación desfasada. Si no la hay, se marca hecha sin editar.
  - **Agente:** `concept-developer`

### Fase 3: Verificación

- [ ] **TASK-04:** Escribir y ejecutar los tests definidos en el plan
  - **Agente:** `code-tester`
- [ ] **TASK-05:** Comprobar que la documentación y la spec dicen lo mismo que el código
  - **Agente:** `concept-tester`

### Fase 4: Pull request

- [ ] **TASK-06:** Generar el mensaje de commit y guardar el trozo
  - **Agente:** `orquestador`
- [ ] **TASK-07:** Pedir la revisión si la issue nombra revisores
  - **Agente:** `orquestador`
