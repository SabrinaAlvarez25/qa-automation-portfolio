# Estrategia de automatización — Academia sin Humo

**Sistema bajo prueba:** `https://playground.calidadsinhumo.com`
**Especificación:** `https://playground.calidadsinhumo.com/documentacion`
**Fecha de esta versión:** 23/09/2026
**Responsable:** Sabrina Alvarez

> Este archivo **no es un ejercicio de clase**. Es el backlog que dirige lo que se construye desde
> C10: cuando abras Playwright, el primer test sale de la sección 5 de este archivo.
>
> Tres reglas que lo sostienen:
>
> 1. **Ningún ítem entra sin fuente.** Si no puedes decir de qué archivo, REQ o fila salió, no es un
>    candidato: es una idea. Las ideas van a la sección 6.
> 2. **Las columnas «decisión» y «razón» las escribes tú.** El score ordena la conversación; no la
>    cierra. Desde C7, quien propone los números puede ser una skill. Quien firma, no.
> 3. **«No automatizar» no significa «no probar».** Cada descarte dice qué se hace en su lugar.

---

## 0. De dónde salieron los candidatos

| Fuente | Qué aporta | Dónde vive |
|---|---|---|
| `docs/contrato-api.md` §4 y §5 | las discrepancias con su REQ y las incógnitas que escribiste ejecutando | C6 |
| `docs/contrato-api.md` §10 | **tu lista cruda**: todo lo que se te ocurrió probar, sin ordenar | tarea de C6 |
| `docs/mapa-selectores.md` | los elementos del login ya localizados y comprobados en el DOM real | C3 · C4 |
| Lo que sé de mi equipo | cada cuánto sale una versión, qué está por cambiar, qué datos puedo preparar | mi cabeza — y por eso ninguna IA lo tiene |

---

## 1. Contexto que hoy tengo (lo que la IA no puede saber)

> Rellena lo que sepas. Lo que no sepas, escríbelo como pregunta: también es información, y es la
> entrada nº 2 de la skill que prioriza. Si esta sección está vacía, la mitad de los puntajes va a
> volver marcada `SIN CONTEXTO` — y eso es correcto, no es un fallo.

- **Cada cuánto sale una versión nueva:**
No tengo este dato todavía. Preguntar al equipo cuál es la frecuencia habitual de releases.
- **Qué parte del producto está por cambiar o en construcción:**
No tengo este dato todavía. Preguntar qué áreas están actualmente en desarrollo o sujetas a rediseño.
- **Qué datos de prueba puedo preparar o resetear sin pedirle permiso a nadie:**
No tengo este dato todavía. Preguntar qué datos de prueba están disponibles y cuáles se pueden resetear.
- **Qué falla dejaría a un usuario afuera del producto:**
El acceso/autenticación es un flujo crítico; confirmar con el equipo cuáles son los escenarios considerados críticos para el producto.
- **Cuánto tiempo tengo por semana para mantener tests:**
No tengo este dato todavía. Preguntar cuánto tiempo de mantenimiento está previsto para la suite.

---

## 2. Los cuatro criterios y la escala
Cada candidato se puntúa de **1 a 3** en cuatro criterios. **Los cuatro apuntan en la misma
dirección: más alto = mejor candidato a automatizar.**

| Criterio | La pregunta | 1 punto | 2 puntos | 3 puntos |
|---|---|---|---|---|
| **Frecuencia** | ¿cada cuánto habría que volver a correr esta prueba? | una sola vez | de vez en cuando, en alguna versión | en cada versión, o todos los días |
| **Estabilidad** | ¿cambia seguido lo que esta prueba verifica? | cambia cada semana o está en construcción | cambia a veces | estable desde hace meses |
| **Riesgo** | si esto falla en producción, ¿qué tan grave es? | cosmético: nadie se entera | molesta, pero se puede seguir trabajando | crítico: acceso, datos, dinero, seguridad |
| **Mantenimiento** | ¿cuánto trabajo cuesta mantener vivo este test? | caro: dato que se prepara a mano, espera fija, depende de terceros, selector frágil | mantenible con esfuerzo | barato: dato controlado, selector estable, respuesta textual |

> **Ojo con el cuarto.** Es el que se lee al revés: **3 es el más FÁCIL de mantener.** Está invertido
> a propósito para que los cuatro sumen en la misma dirección y el total se lea derecho.

**Total** = suma de los cuatro. Va de **4** a **12**.

| Total | Zona | Lectura |
|---|---|---|
| 10 – 12 | 🟢 verde | candidato claro |
| 7 – 9 | 🟡 amarillo | hay una tensión entre criterios: decides tú y lo argumentas |
| 4 – 6 | 🔴 rojo | no automatizar por ahora |

> **La zona es una lectura, no una sentencia.** Un total de 10 con **estabilidad = 1** puede ser un
> no: significa que el test se va a romper todas las semanas antes de haber encontrado un bug. Un
> criterio en 1 puede tumbar un puntaje alto, y eso se escribe en la columna «razón».
>
> Y al revés también: **tres candidatos pueden sacar 12 y terminar con tres decisiones distintas.**
> Eso pasó en C7 con las filas `L1`, `E2` y `CAT1` de la sección 3. El total no las separó; las
> separaron tres preguntas que los cuatro criterios no hacen:
>
> - **¿para qué está este test?** — si no puedes declarar su propósito, no entra;
> - **¿cuándo se escribe?** — un test contra un bug conocido y sin arreglar nace en rojo;
> - **¿qué bug atraparía que no atrape otro?** — si la respuesta es «ninguno», es redundante.

**Decisiones posibles** (no son solo dos):

`AUTOMATIZAR YA` · `AUTOMATIZAR DESPUÉS DE …` · `PROBAR A MANO` · `EXPLORATORIO` · `NO PROBAR`

| Decisión | Cuándo | Qué significa |
|---|---|---|
| `AUTOMATIZAR YA` | verde y sin condición pendiente | entra a la primera tanda |
| `AUTOMATIZAR DESPUÉS DE …` | el candidato vale, pero falta algo concreto | se escribe **qué** falta: un arreglo, un dato de prueba, que el rediseño termine |
| `PROBAR A MANO` | no vale el mantenimiento, pero sí la verificación | queda en el checklist de la versión |
| `EXPLORATORIO` | no hay expectativa definida todavía | se reserva tiempo para mirarlo sin guion |
| `NO PROBAR` | ni el riesgo ni la frecuencia lo justifican | se escribe igual, con su razón, para no volver a discutirlo el mes que viene |



## 3. El backlog priorizado


Ordenado por decisión, no por total. Las tres filas fueron revisadas y decididas por mí a partir de la fuente y la evidencia disponible.

| #    | Candidato                                                                                                 | Fuente                                   | Frec | Estab | Riesgo | Mant | Total | Zona | Decisión (mía)                                | Razón (mía)                                                                                                                                                                                                                                                             | Qué cambiaría mi decisión                                                                                                             |
| ---- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ---: | ----: | -----: | ---: | ----: | ---- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| L1 | Login con credenciales válidas muestra mensaje de bienvenida con el nombre | `mapa-selectores.md` | SIN CONTEXTO | SIN CONTEXTO | 3 | SIN CONTEXTO | - | - | AUTOMATIZAR DESPUÉS DE confirmar el contexto necesario | Es un comportamiento crítico porque el acceso al producto depende del login y además verifica específicamente el mensaje de bienvenida. Sin embargo, todavía falta información del equipo para puntuar frecuencia, estabilidad y mantenimiento. | Si el equipo confirma la frecuencia de ejecución, la estabilidad del flujo y las condiciones de mantenimiento del test. |
                              |
| E2 | `POST /api/enroll` con `courseId` de un curso cuyo prerrequisito no fue completado debería devolver `403` | `contrato-api.md` §4 · REQ-A03 · REQ-C06 | SIN CONTEXTO | SIN CONTEXTO | 3 | SIN CONTEXTO | - | - | AUTOMATIZAR DESPUÉS DE que se corrija la discrepancia | Es un comportamiento importante porque la API debe rechazar una inscripción cuando el prerrequisito no fue completado. Actualmente existe una discrepancia conocida: el contrato espera `403`, pero la ejecución del 2026-09-16 registró `500`. Automatizarlo antes de corregir la discrepancia produciría un fallo conocido. | Si se corrige la discrepancia y la API empieza a devolver el `403` esperado. |

| CAT1 | `GET /api/courses` devuelve `200` y `Content-Type: application/json` | `contrato-api.md` §3 · REQ-C01 | SIN CONTEXTO | SIN CONTEXTO | 2 | SIN CONTEXTO | - | - | NO PROBAR | El endpoint forma parte del catálogo, pero una prueba aislada que solamente compruebe el `200` y el tipo de contenido aporta poca información nueva si esos datos ya quedan verificados por otros flujos que utilizan el catálogo. | Si el equipo necesitara explícitamente un smoke test independiente del catálogo para detectar rápidamente una caída de este endpoint. |

### Firma de esta versión del backlog

Esto no es una formalidad. Firmar quiere decir que si dentro de un mes alguien pregunta por qué un ítem quedó afuera, la razón está escrita y tiene tu nombre al lado.

**Firmo yo:** Sabrina Alvarez

**Fecha:** 21/09/2026

**Filas firmadas:** 3 de 3

**Quién propuso los puntajes:** `.agents/skills/priorizar-automatizacion` · corrida del 21/09/2026

**Lo que NO firmo todavía, y qué dato me falta:**

> No firmo todavía los puntajes que dependan de información del equipo que no está documentada en el repositorio.

### Corrida S9 — Priorización de los 8 casos de login

La skill `priorizar-automatizacion` fue ejecutada sobre los 8 casos de `docs/casos-login.md` el 23/09/2026.

| # | Candidato                                   | Fuente                                | Frec | Estab        | Riesgo | Mant         | Total | Zona | Decisión (mía)                                                             | Razón (mía)                                                                                                                               | Qué cambiaría mi decisión                                                                            |
| - | ------------------------------------------- | ------------------------------------- | ---: | ------------ | -----: | ------------ | ----- | ---- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 1 | Login con credenciales válidas              | CA4 · REQ-L04 · `docs/casos-login.md` |    3 | SIN CONTEXTO |      3 | SIN CONTEXTO | —     | —    | AUTOMATIZAR DESPUÉS DE confirmar contexto necesario                        | Es un flujo crítico de acceso y valida el inicio de sesión correcto y el mensaje de bienvenida.                                           | Confirmar estabilidad, frecuencia de ejecución, datos de prueba y mantenimiento.                     |
| 2 | Contraseña incorrecta                       | CA2 · REQ-L02                         |    3 | SIN CONTEXTO |      3 | SIN CONTEXTO | —     | —    | AUTOMATIZAR DESPUÉS DE confirmar contexto necesario                        | Es un escenario de autenticación y permite verificar que un intento inválido no permita el acceso.                                        | Confirmar estabilidad, frecuencia de ejecución, datos de prueba y mantenimiento.                     |
| 3 | Email no registrado                         | CA2 · REQ-L02                         |    3 | SIN CONTEXTO |      3 | SIN CONTEXTO | —     | —    | AUTOMATIZAR DESPUÉS DE confirmar contexto necesario                        | Es un escenario de autenticación que debe impedir el acceso con un usuario no registrado.                                                 | Confirmar estabilidad, frecuencia de ejecución, datos de prueba y mantenimiento.                     |
| 4 | Quinto intento fallido y bloqueo            | CA3 · REQ-L03                         |    3 | SIN CONTEXTO |      3 | SIN CONTEXTO | —     | —    | AUTOMATIZAR DESPUÉS DE confirmar contexto y datos para resetear el bloqueo | Verifica una regla de seguridad importante del login.                                                                                     | Confirmar cómo preparar y resetear los intentos fallidos en cada ambiente.                           |
| 5 | Cuarto intento fallido sin bloqueo          | CA3 · REQ-L03                         |    3 | SIN CONTEXTO |      3 | SIN CONTEXTO | —     | —    | AUTOMATIZAR DESPUÉS DE confirmar contexto y datos para resetear el bloqueo | Permite comprobar el límite anterior al bloqueo definido por la historia.                                                                 | Confirmar cómo preparar y resetear los intentos fallidos en cada ambiente.                           |
| 6 | Final del bloqueo cuando el timer llega a 0 | CA3 · REQ-L03                         |    3 | SIN CONTEXTO |      2 | SIN CONTEXTO | —     | —    | AUTOMATIZAR DESPUÉS DE confirmar contexto y forma de controlar la espera   | Verifica que el botón se habilite exactamente cuando termina el bloqueo.                                                                  | Confirmar si existe una forma controlada de evitar esperas fijas y cómo mantener el caso.            |
| 7 | Email vacío                                 | CA1 · REQ-L01                         |    3 | SIN CONTEXTO |      1 | SIN CONTEXTO | —     | —    | PROBAR A MANO                                                              | Es un caso de bajo riesgo y la comprobación es simple. Por ahora no justifica automatización inmediata sin conocer el valor de regresión. | Automatizar si comienza a fallar con frecuencia o si el equipo lo incorpora como chequeo recurrente. |
| 8 | Contraseña vacía                            | CA1 · REQ-L01                         |    3 | SIN CONTEXTO |      1 | SIN CONTEXTO | —     | —    | PROBAR A MANO                                                              | Es un caso de bajo riesgo y la comprobación es simple. Por ahora no justifica automatización inmediata sin conocer el valor de regresión. | Automatizar si comienza a fallar con frecuencia o si el equipo lo incorpora como chequeo recurrente. |

**Puntajes:** fueron propuestos por la skill. Estabilidad y mantenimiento quedan como `SIN CONTEXTO`, por lo que no se calcula Total ni Zona.

**Casos que por ahora no considero necesario automatizar:** los casos 7 y 8 pueden probarse manualmente porque son validaciones simples y de bajo riesgo. Esta decisión podría cambiar si el equipo informa que son escenarios frecuentes de regresión.

### Firma de la corrida S9

* **Firmo yo:** Sabrina Alvarez
* **Fecha:** 23/09/2026
* **Filas decididas y firmadas:** 8 de 8
* **Puntajes propuestos por:** `.agents/skills/priorizar-automatizacion/SKILL.md`
* **Observación:** no cierro Total ni Zona porque faltan datos de estabilidad y mantenimiento.

>
## 4. Los descartes, con su razón

> Un descarte sin razón escrita se vuelve a discutir el mes que viene. Uno con razón escrita se
> defiende en treinta segundos.

| Candidato descartado                                                            | Por qué no se automatiza                                                                                                                                                                         | Qué se hace en su lugar                                                                                                                                                     |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| El botón *Iniciar sesión* conserva el color de marca y el título queda centrado | Es un comportamiento cosmético y no existe un requerimiento que lo respalde. Además, una aserción de color puede romperse con cambios de identidad visual sin representar un problema funcional. | Revisión visual en cada versión. Si aparece un requerimiento de accesibilidad o contraste, se vuelve a evaluar y podría automatizarse con una herramienta de accesibilidad. |
|                                                                                 |                                                              

---

## 5. Los tres primeros

> Esta es la sección que se abre en **C10**. Lo que esté acá arriba es lo que se implementa primero.

| Orden | Candidato                                                                       | Por qué va primero                                                                                                                                         | Qué evidencia voy a producir                                                                                                                       |
| ----- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | L1 — Login con credenciales válidas muestra mensaje de bienvenida con el nombre | Lo priorizo primero porque el login es una entrada necesaria para muchos flujos y además este caso verifica específicamente REQ-L04.                       | Una prueba automatizada que confirme que el usuario puede iniciar sesión y que se muestra el mensaje de bienvenida con su nombre.                  |
| 2     | E2 — `POST /api/enroll` con prerrequisito no completado debería devolver `403`  | Lo priorizo después porque detecta una discrepancia importante entre el comportamiento esperado y el observado. Se implementará cuando se corrija REQ-A03. | Una prueba automatizada que confirme que la API rechaza la inscripción cuando no se cumple el prerrequisito.                                       |
| 3     | CAT1 — `GET /api/courses` devuelve `200` y `Content-Type: application/json`     | Lo dejo tercero porque, aunque es sencillo y tiene una fuente clara, actualmente aporta poca información nueva si otros flujos ya utilizan el catálogo.    | Una comprobación del estado `200` y del formato de respuesta del catálogo, si posteriormente se considera necesario como smoke test independiente. |

**Lo que hoy no se puede verificar** (y por qué):

* E2 no se puede verificar todavía como prueba automatizada porque en la ejecución del 16/09/2026 la API devolvió 500 en lugar del 403 definido por el requisito. Primero debe corregirse REQ-A03.

-

---

## 6. Ideas sin fuente

> Lo que se te ocurrió pero todavía no puedes rastrear a un archivo, un REQ o una observación
> propia. No entra al backlog hasta que tenga fuente. **Esta sección no es un fracaso: es la
> antesala.** Muchas veces una idea sin fuente es en realidad una pregunta que nadie hizo todavía.

-

---

## 7. Cómo se prioriza: la skill

> **La instrucción de priorización no está en este archivo.** Vive en un solo lugar:
> `.agents/skills/priorizar-automatizacion/SKILL.md`, la primera skill de este repositorio.
>
> La razón es práctica, no estética: cuando un procedimiento tiene dos copias, se corrige una y la
> otra sigue circulando vieja. Este archivo guarda **los criterios, la escala y las decisiones** —el
> formato del documento—. La skill guarda **el procedimiento** —qué se le pide, con qué límites y
> dónde para—.

Lo que hay que saber para trabajar con ella:

| | |
|---|---|
| **Qué necesita** | 1 · la lista de candidatos con fuente (`contrato-api.md` §10 o la sección 6 de acá) · 2 · el contexto de equipo de la sección 1 · 3 · los criterios de la sección 2 |
| **Qué devuelve** | una tabla con `# · candidato · fuente · Frec · Estab · Riesgo · Mant · Total · Zona · qué dato me falta` |
| **Qué NO devuelve** | las columnas «decisión» y «razón». Esas dos no aparecen en su salida, por diseño |
| **Cuándo para y pregunta** | cuando un puntaje depende de un dato que no está en el repositorio |

**El único pedido que hace falta escribir**, si tu herramienta lee el repositorio:

```text
Usa la skill priorizar-automatizacion sobre los candidatos de docs/contrato-api.md §10
y el contexto de docs/estrategia-automatizacion.md §1.
```

Si tu herramienta **no** ve tus archivos, la sección 8 del `SKILL.md` explica qué pegar a mano. No
cambian los pasos, ni los límites, ni el criterio de terminado: cambia dónde vive el contexto.

---

## 8. Gate humano

- [x] Cada ítem del backlog tiene su fuente: archivo, REQ o fila. Ninguno dice "se me ocurrió".
- [x] Cada ítem tiene decisión **y** razón escritas por mí, no por la skill.
- [x] Cada celda que la skill marcó `SIN CONTEXTO` está resuelta, o dice qué dato falta y a quién se lo voy a pedir.
- [x] Hay al menos un descarte con su razón y con qué se hace en su lugar.
- [x] La columna «qué cambiaría mi decisión» está llena en los tres primeros.
- [x] Puedo defender el orden de la sección 5 delante de alguien que proponga otro.
- [x] La firma de la sección 3 está completa, con fecha y con el número de filas firmadas.
- [x] No hay ni una línea de código de test en este archivo. Eso empieza en C10.

**La prueba de la reunión:** si alguien señala una fila y pregunta *"¿por qué esto va antes que
aquello?"*, la respuesta tiene que ser una razón escrita, no *"lo puso la IA"* ni *"sumó más"*.

---

## 9. Adónde va este archivo

- **C8** convierte este repositorio en un sistema de trabajo completo: las reglas de
  `.agents/rules/criterio-qa.md` cosechadas de verdad, `agents.md` entendido, la portabilidad a otras
  herramientas y una segunda skill empaquetada sin guía paso a paso.
- **C9** toma la fila `L1` de la sección 3 y le genera casos de prueba con un juez que los revisa.
- **C10** abre la sección 5 y toma el primer ítem: ese es el primer test de Playwright del curso.
- **C11 a C17** vuelven acá cada vez que hay que decidir qué se prueba a continuación.
- **C18 a C20** lo usan como estrategia del proyecto final: un backlog con razones escritas es la
  parte del portfolio que se puede defender en una entrevista.

Este archivo es **vivo**: se revisa cuando el producto cambia, cuando cambia el equipo o cuando una
decisión envejece. Una estrategia de hace seis meses que nadie tocó no es una estrategia: es un
documento.



---

## 10. Proyecto final · Subida de CV

> La consigna del proyecto final pide esta sección como «nueva §7». En este archivo la §7 ya existía
> (cómo se prioriza con la skill), así que va como §10 para no modificar lo escrito en la cursada.

**Zona:** Subida de CV · `/perfil` · REQ-U01 a REQ-U03
**Fuente de verdad:** `https://playground.calidadsinhumo.com/documentacion`, sección 9
**Endpoint:** `POST /api/upload` (observado en Network el 20/11/2026, ver `docs/contrato-api.md` §0)

### 10.1 Riesgo principal

Si el sistema acepta cualquier archivo y además confirma «CV subido correctamente», una estudiante que se equivocó de archivo cree que su CV quedó cargado y puede perder una oportunidad sin saber por qué. Para la academia, aceptar archivos que no son PDF o que superan los 2 MB abre la puerta a archivos con virus y a archivos pesados que ocupan espacio, y pone en riesgo la confianza de quienes reciben esos CV.


### 10.2 Candidatos de mi zona

| # | Candidato | Fuente |
|---|---|---|
| U1 | Un PDF válido de menos de 2 MB se acepta | REQ-U01 · REQ-U02 |
| U2 | Una imagen (.png o .jpg) se rechaza | REQ-U02 |
| U3 | Un archivo de texto (.txt) se rechaza | REQ-U02 |
| U4 | Un PDF de exactamente 2 MB se acepta | REQ-U03 («inclusive») |
| U5 | Un PDF apenas por encima de 2 MB se rechaza | REQ-U03 |
| U6 | Un PDF de 2.5 MB se rechaza | REQ-U03 |

**Ideas sin fuente** (la spec no las cubre; no se puntúan):
- Enviar sin archivo: hoy responde 500. Observado el 20/11/2026.
- El selector de archivos no filtra por PDF. Observado el 20/11/2026.


### 10.3 Backlog priorizado de mi zona

Puntajes propuestos por `.agents/skills/priorizar-automatizacion` (corrida del 22/11/2026). Decisión y razón, mías.

| # | Candidato | Fuente | Frec | Estab | Riesgo | Mant | Total | Zona | Decisión (mía) | Razón (mía) | Qué cambiaría mi decisión |
|---|---|---|---:|---:|---:|---:|---:|---|---|---|---|
| U1 | Un PDF válido de menos de 2 MB se acepta | REQ-U01 · REQ-U02 | 3 | SIN CONTEXTO | 3 | 3 | — | — | AUTOMATIZAR YA | Manda el riesgo: es el único test que verifica que una estudiante puede subir un CV válido; si al corregir la validación se rompen todas las subidas, solo este lo detecta. Evidencia: el 20/11/2026 un PDF de 0,37 MB respondió 200 y «CV subido correctamente». Es barato (el test genera el PDF) y es la base del flujo E2E. | Que la docente anuncie un rediseño de `/perfil`: la estabilidad bajaría y esperaría a que termine. |
| U2 | Una imagen (.png o .jpg) se rechaza | REQ-U02 | 3 | SIN CONTEXTO | 3 | 3 | — | — | AUTOMATIZAR YA | Manda el riesgo: es mi riesgo principal (§10.1) y el único test que vigila que no entren imágenes. Evidencia: el 20/11/2026 una imagen .png respondió 200 y «CV subido correctamente». Hoy va a fallar y ese es el hallazgo: cuando confirme el bug, lo marco con `test.fail()`, su número y su fecha (consigna, pieza 8 y regla 2). | Que la spec cambie y acepte imágenes, o que al analizarlo confirme que no es un bug. |
| U3 | Un archivo de texto (.txt) se rechaza | REQ-U02 | 3 | SIN CONTEXTO | 3 | 3 | — | — | AUTOMATIZAR YA | Parece repetido con U2, pero no lo es: si corrigen el bug solo para imágenes, U2 pasa y el texto sigue entrando; solo este lo detectaría. La spec nombra el texto explícitamente («imagen, texto, etc.»). Evidencia: el 22/11/2026 un .txt respondió 200 y «CV subido correctamente». Mismo tratamiento que U2 con `test.fail()`. | Que la validación quede corregida para cualquier tipo que no sea PDF y U2 lo demuestre: ahí U3 pasaría a redundante. |
| U4 | Un PDF de exactamente 2 MB se acepta | REQ-U03 («inclusive») | 3 | SIN CONTEXTO | 3 | 3 | — | — | AUTOMATIZAR YA | Manda el valor límite: es el único test que detecta si, al corregir el bug, el límite queda demasiado estricto y rechaza un PDF de 2 MB justo, que la spec dice que se acepta. U1 y U5 no lo detectarían. Todavía no tengo evidencia propia de este borde; antes de escribir el test defino cuántos bytes son 2 MB (pregunta abierta). | Que no pueda resolver cuántos bytes son 2 MB: lo dejaría como EXPLORATORIO hasta definirlo. |
| U5 | Un PDF apenas por encima de 2 MB se rechaza | REQ-U03 | 3 | SIN CONTEXTO | 3 | 3 | — | — | AUTOMATIZAR YA | Manda el valor límite: es el otro lado del borde y el único que detecta un límite mal puesto, aunque sea por poco. Evidencia: el 20/11/2026 un PDF de 2.274.274 bytes respondió 200 y «CV subido correctamente». Hoy va a fallar: cuando confirme el bug, lo marco con `test.fail()`. | Que la spec cambie el tamaño máximo. |
| U6 | Un PDF de 2.5 MB se rechaza | REQ-U03 | 3 | SIN CONTEXTO | 3 | 3 | — | — | PROBAR A MANO | Es redundante con U5: cualquier bug de tamaño que atrape U6 ya lo atrapa U5, que está más cerca del límite (Clase 7: «¿qué bug atraparía que no atrape otro?»). Como la spec nombra el 2.5 MB textual, lo dejo como verificación manual en vez de cargar la suite con un test repetido. | Que se elimine U5, o que U5 y U6 empiecen a dar resultados distintos. |

**Lo que cambié de la propuesta de la skill:**
- **Riesgo de U4: de 2 a 3.** Si U4 falla, una estudiante con un CV válido no lo puede subir: es la misma consecuencia que U1, que la skill puntuó con 3.
- **U3 «no verificable hoy»:** la skill lo supuso sin evidencia. Lo probé a mano el 22/11/2026 y lo confirmé.
- **U2, U3 y U5 «no verificables hoy»:** no lo acepto. Sí son verificables: el test corre y muestra la diferencia con la spec. Que hoy fallen es el hallazgo (regla 1: «La spec manda»).

**Por qué no hay Total ni Zona:** la estabilidad quedó `SIN CONTEXTO` porque el producto es de la docente y no conozco su calendario de cambios. Prefiero dejarlo así antes que inventar un número.

### Firma de esta versión del backlog

**Firmo yo:** Sabrina Alvarez
**Fecha:** 22/11/2026
**Filas firmadas:** 6 de 6
**Quién propuso los puntajes:** `.agents/skills/priorizar-automatizacion` · corrida del 22/11/2026
**Lo que NO firmo todavía, y qué dato me falta:** la estabilidad de las 6 filas. Me falta saber si la docente tiene previsto cambiar `/perfil` o la sección 9 de la spec.


### 10.4 Alcance

> Plan al 22/11/2026. Lo actualizo cuando termine los tests.

**Qué voy a probar, y por qué:**
- **Solo la página de subida de CV** (`/perfil`): la pantalla y lo que le envía al servidor (`POST /api/upload`). La consigna pide elegir una zona y esta es la mía.
- **Dos formas de elegir las pruebas:** separar los archivos en grupos (PDF y no PDF) y probar justo en el límite de tamaño (2 MB).
- **5 pruebas automáticas** (U1 a U5 de §10.3): un ejemplo de cada grupo y los dos lados del límite.
- **De tres formas:** directo al servidor (API), por la pantalla como lo haría una persona (E2E) y una que combina las dos (integrado).
- **Las pruebas que hoy fallan también entran.** Si encontré un error, la prueba se queda, marcada como error conocido, con su número y su fecha. No se borra para que todo dé verde.

**Qué no voy a probar, y por qué:**
- **El PDF de 2.5 MB (U6) en forma automática:** ya lo cubre U5. Lo pruebo a mano.
- **Subir sin archivo y que el selector muestre todos los archivos:** la documentación no dice qué debería pasar, así que no tengo con qué comparar.
- **Otras páginas del producto:** la consigna pide una zona y tengo tiempo hasta el 30/11/2026. Prefiero probar poco y bien.
- **Accesibilidad:** es opcional según la docente. Lo decido al final, si me queda tiempo.

**Lo que hice, al 01/12/2026** (comparado con el plan de arriba):
- **5 pruebas automáticas (U1 a U5): hechas.** Por API están las 5 (`tests/api/cv.api.spec.ts`). Por pantalla, la imagen (U2, `tests/e2e/cv.spec.ts`). Integrado, el PDF chico (U1, `tests/integrado/cv-consistencia.spec.ts`).
- **Las tres formas: hechas.** API, E2E e integrado corren solos en el pipeline con cada push.
- **Los rojos se quedaron, marcados:** BUG-CV-01 (API casos 1 y 2, y E2E) y BUG-CV-02 (API caso 3), con `test.fail()`, número y fecha. Reporte: `reports/bugs-cv.md`.
- **El PDF de 2,5 MB (U6), a mano: hecho el 01/12/2026.** Lo aceptó: es otra evidencia de BUG-CV-02 (`docs/casos-cv.md`, sección «Caso 4 · probado a mano»).
- **Lo que no probé sigue igual:** otras páginas y subir sin archivo.
- **Accesibilidad:** todavía sin decidir.


### 10.5 Qué no demuestra mi suite

Aunque todos los tests den el resultado esperado, la suite **no** demuestra:
- **Que el CV quede guardado y se pueda abrir después.** Los tests verifican si el sistema acepta o rechaza el archivo; no observé ninguna pantalla ni endpoint que muestre el CV subido.
- **Que el sistema distinga un PDF real de otro archivo con nombre o tipo de PDF.** Los archivos de prueba los genera el test y la spec no dice cómo se decide si un archivo es PDF.
- **Que el sistema esté protegido contra archivos con virus.** Es parte de mi riesgo principal (§10.1), pero ningún test lo verifica.
- **Que funcione en otros navegadores.** La suite corre solo en Chromium (`playwright.config.ts`).
- **Que el comportamiento se mantenga en el tiempo.** El producto es de la docente: cada resultado vale para la fecha de su run.