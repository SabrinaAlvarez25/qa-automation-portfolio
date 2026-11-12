# Reporte de @api-agent — GET /api/courses

| | |
|---|---|
| **Fecha** | 2026-11-12 |
| **Modo** | `CONTINUAR` (el archivo objetivo ya existía: referencia verificada de S16 + `test.fail()` puesto por la QA) |
| **Estado** | `CANDIDATO CON HALLAZGOS` |
| **Rúbrica** | 8/8 |
| **Intentos** | 1 de 3 |
| **Decisión humana** | `PENDIENTE` |

## Entradas

| | |
|---|---|
| `OBJETIVO` | cubrir GET /api/courses |
| `FUENTE` | `docs/contrato-api.md` |
| `ALCANCE` | `tests/api/courses.api.spec.ts` · `services/cursos.service.ts` · `reports/api-agent-report.md` |
| `ARCHIVO_OBJETIVO` | `tests/api/courses.api.spec.ts` |
| `COMANDO_OBJETIVO` | `npx playwright test tests/api/courses.api.spec.ts` |

## Lista blanca (§0 de la fuente)

`POST /api/login` · `POST /api/enroll` · `GET /api/courses` · `GET /api/auth/me` · `GET /api/progress` · `GET /api/students`

Usadas en esta suite: `GET /api/courses` y `POST /api/enroll` (como paso previo de REQ-C04).

## Tabla de trazabilidad

| # | Test (título) | Método + ruta | Dato | Status esperado | REQ | Línea textual del contrato |
|---|---|---|---|---|---|---|
| 1 | `§3 · REQ-C01 · el catálogo devuelve 200 y cada curso trae los campos del contrato` | GET /api/courses | — | `200` | REQ-C01 · §3 | §3: «Status esperado \| `200`» · «Qué devuelve \| `{"courses":[...],"total":N}`» · «Campos de cada curso: `id`, `title`, `description`, `level`, `duration`, `prerequisiteId`, `maxStudents`, `enrolled`, `icon`» |
| 2 | `§3 · REQ-C04 · inscribirse reduce en 1 los cupos disponibles` | POST /api/enroll → GET /api/courses | `{"courseId":"fundamentos"}` | `200` (enroll, §1 caso 1) | REQ-C04 · REQ-A03 | REQ-C04: «Al inscribirse exitosamente, el número de cupos disponibles debe reducirse en 1.» |

## Rúbrica de verificación

| # | Punto | Resultado |
|---|---|---|
| 1 | Cada test cita un REQ | ✅ REQ-C01 y REQ-C04 en el título |
| 2 | El REQ existe en `FUENTE` | ✅ REQ-C01 en §0 y §3 · REQ-C04 en §3 |
| 3 | La ruta está en la lista blanca | ✅ |
| 4 | El status sale de §0–§3 | ✅ `200` de §3 y de §1 caso 1; ninguno copiado de la respuesta |
| 5 | Las aserciones dicen qué se rompió | ✅ las aserciones nuevas llevan mensaje con la cita de §3 |
| 6 | Datos dinámicos no fijados | ✅ se afirma `antes - 1`, la forma de `total`, nunca valores |
| 7 | Se respetan las convenciones | ✅ fixture `cursos`, `CursosService.listar()`, títulos `§3 · REQ-XXX · …` |
| 8 | Nada fuera de `ALCANCE` | ✅ solo el spec y este reporte |

**8/8.**

## Ejecución

```
$ npx playwright test tests/api/courses.api.spec.ts

Running 2 tests using 1 worker

  ok 1 tests\api\courses.api.spec.ts:18:5 › §3 · REQ-C01 · el catálogo devuelve 200 y cada curso trae los campos del contrato (2.5s)
  x  2 tests\api\courses.api.spec.ts:37:5 › §3 · REQ-C04 · inscribirse reduce en 1 los cupos disponibles (644ms)

  2 passed (4.2s)
EXIT CODE: 0
```

Pasados: 2 · Fallidos: 0 · **El test 2 cuenta como pasado porque es un fallo esperado (`test.fail()`).**

El error real detrás del fallo esperado (extraído con `--reporter=json`, sin tocar el test):

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 5
Received: 6

  49 |   // REQ-C04: «Al inscribirse exitosamente, el número de cupos disponibles debe reducirse en 1.»
> 50 |   expect(await cupos()).toBe(antes - 1);
```

La inscripción previa respondió `200` (la aserción de la línea 46 pasó): el rojo es de REQ-C04, no de REQ-A03.

## Fallos clasificados

| Test | Clasificación | REQ | Línea textual | Evidencia |
|---|---|---|---|---|
| 2 · REQ-C04 | `DISCREPANCIA_CONTRATO_PRODUCTO` | REQ-C04 | «Al inscribirse exitosamente, el número de cupos disponibles debe reducirse en 1.» | Expected 5 · Received 6: después de inscribirse en `fundamentos` los cupos no cambian |

**No se corrige.** La suite está bien y el producto no cumple.

**Sobre el `test.fail()`:** no lo puso el agente. Lo puso la QA (BUG-COURSES-01, 12/11/2026) antes de esta corrida, y el agente no lo tocó. Por eso el exit code es 0 aunque la discrepancia sigue viva. Mantenerlo o quitarlo es decisión de la QA.

## No puedo cubrir

| Qué | Motivo |
|---|---|
| Si GET /api/courses necesita sesión | §3: «¿Necesita sesión? \| **el documento no lo dice**» |
| Que `total` sea igual a `courses.length` | el contrato solo escribe `total: N`; la relación no está definida |
| Cupos de un curso concreto como valor fijo | datos dinámicos: se afirma la regla, no el número |

## Archivos tocados

| Archivo | Cambio |
|---|---|
| `tests/api/courses.api.spec.ts` | test 1: dos aserciones nuevas para la forma `{"courses":[...],"total":N}` de §3, con su cita encima. Test 2 sin cambios |
| `reports/api-agent-report.md` | creado |

`services/cursos.service.ts` no se tocó: `listar()` ya existía.

---

**Decisión humana: PENDIENTE**
