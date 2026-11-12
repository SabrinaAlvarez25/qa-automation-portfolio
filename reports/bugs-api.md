# Bugs de API — Academia sin Humo

> Redactado con la skill `reportar-bug` (`.agents/skills/reportar-bug/SKILL.md`).
> Fuente: `docs/contrato-api.md`. La severidad la decide la QA.

---

## BUG-COURSES-01 · Inscribirse en un curso no reduce sus cupos disponibles

| | |
|---|---|
| **Dónde** | `POST /api/enroll` seguido de `GET /api/courses` · `https://playground.calidadsinhumo.com` |
| **Dato** | `{"courseId":"fundamentos"}` |
| **Fecha y quién lo vio** | 2026-11-12 · Sabrina Alvarez (QA), con el test `§3 · REQ-C04` de `tests/api/courses.api.spec.ts` y con `curl` |
| **Severidad** | `PENDIENTE` |

**Esperado** — `docs/contrato-api.md` §3, regla asociada REQ-C04:

> *"Al inscribirse exitosamente, el número de cupos disponibles debe reducirse en 1."*

La inscripción es exitosa según §1, caso 1: `200` — `status: "inscrito"` (REQ-A03).
Cupos disponibles = `maxStudents - enrolled` (campos de §3).

**Obtenido** — `curl`, 2026-11-12T20:24:00Z:

```
--- GET /api/courses (antes)
{"id":"fundamentos","maxStudents":30,"enrolled":24}
--- POST /api/enroll
HTTP/1.1 200 OK
{"courseId":"fundamentos","status":"inscrito","displayStatus":"inscrito","progress":0,"certificates":0,"enrolledAt":1794515042992,"message":"Inscripción exitosa a \"Fundamentos de Testing\"","spotsLeft":6}
--- GET /api/courses (después)
{"id":"fundamentos","maxStudents":30,"enrolled":24}
```

Cupos antes: 30 − 24 = 6 · cupos después: 30 − 24 = 6. La respuesta de la inscripción también dice `"spotsLeft":6`.

Playwright, misma fecha (`npx playwright test tests/api/courses.api.spec.ts`, error real detrás del `test.fail()`):

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 5
Received: 6

> 50 |   expect(await cupos()).toBe(antes - 1);
```

**Para reproducirlo:**

```bash
curl -s https://playground.calidadsinhumo.com/api/courses        # anotar maxStudents y enrolled de "fundamentos"
curl -s -X POST https://playground.calidadsinhumo.com/api/enroll \
  -H 'Content-Type: application/json' -d '{"courseId":"fundamentos"}'
curl -s https://playground.calidadsinhumo.com/api/courses        # comparar
```

**Estado en la suite:** el test está marcado con `test.fail()` por decisión de la QA. Cuando el bug se corrija, el test va a pasar y Playwright lo va a reportar como "expected to fail": esa es la señal para quitar la marca.

---

## Hallazgos que no son bugs

| Qué se observó | Fecha · quién | Por qué no es bug |
|---|---|---|
| `POST /api/enroll` sin cookie responde `200` y devuelve un `Set-Cookie: ash_session=…` nuevo: la inscripción se hace con una sesión recién creada | 2026-11-12 · Sabrina Alvarez (`curl`) | §5: el contrato no define si `/api/enroll` requiere autenticación. Puede influir en si una inscripción anónima debería contar para `enrolled`, pero eso no está definido: **pregunta para producto**, no causa afirmada |
| La respuesta de `POST /api/enroll` trae `spotsLeft`, un campo que el contrato no documenta | 2026-11-12 · Sabrina Alvarez (`curl`) | §1 solo documenta `status`. El valor (`6`) coincide con lo que muestra `GET /api/courses`, pero qué debería mostrar `spotsLeft` no está definido |

## SIN COMPROBAR

Nada. Cada cita está textual en `docs/contrato-api.md` §1 y §3, y cada resultado está copiado de las ejecuciones de arriba.
