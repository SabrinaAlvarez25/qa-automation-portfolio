# Reporte de `automatizar-caso` — Subida de CV (U2)

## 1. Fila del backlog
- **Fuente:** `docs/estrategia-automatizacion.md` §10.3, fila `U2`
- **Candidato:** `Una imagen (.png o .jpg) se rechaza`
- **REQ:** `REQ-U02`
- **Decisión (mía):** `AUTOMATIZAR YA` (firmada por Sabrina Alvarez el `22/11/2026`, `6 de 6`, estabilidad `SIN CONTEXTO`)

## 2. Plan aprobado
- **Caso:** Caso 1 de `docs/casos-cv.md` · Ítem `U2` · `REQ-U02`
- **Archivo objetivo:** `tests/e2e/cv.spec.ts`
- **Pasos:** usar la fixture `perfilPage` (abre `/perfil`), generar en memoria `Buffer.alloc(150_000)` como `'imagen.png'` (`image/png`), esperar `POST /api/upload` con `page.waitForResponse` en paralelo a `perfilPage.subirCv('imagen.png', 'image/png', archivo)`.
- **Verificación (con ajustes aprobados por la QA):**
  - No verificar texto de mensaje en UI (dudas P1/P2 de `docs/casos-cv.md`) ni visibilidad de `botonSubirCv`.
  - Verificar que la respuesta de `POST /api/upload` no sea de éxito (`expect(respuesta.ok(), ...).toBe(false)`), citando textualmente `REQ-U02` y `docs/contrato-api.md` §3-ter.
  - Sin esperas fijas ni `test.fail()`.

## 3. Trazabilidad (8/8)
| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cita ítem y REQ de la fila | ✅ | Cabecera y título en `tests/e2e/cv.spec.ts` (`U2 · REQ-U02`). |
| 2 | El REQ existe en la fuente | ✅ | `REQ-U02` en `docs/casos-cv.md` L9 y `docs/contrato-api.md` L194. |
| 3 | Lo esperado sale de la fuente, no de la pantalla | ✅ | `REQ-U02` y `docs/contrato-api.md` §3-ter L202 (respuesta no 2xx), no el mensaje visto en pantalla. |
| 4 | Usa la fixture | ✅ | Usa `{ page, perfilPage }` de `tests/fixtures.ts` (sin `new PerfilPage`). |
| 5 | Ningún locator fuera del Page Object | ✅ | Toda interacción de página pasa por `perfilPage.subirCv(...)` de `pages/perfil.page.ts`. |
| 6 | Ninguna espera fija | ✅ | Cero `waitForTimeout`/`sleep`; usa `page.waitForResponse` en `Promise.all` y autoespera de Playwright. |
| 7 | Criterio de aserción | ✅ | Aserción directa sobre `respuesta.ok()` de `POST /api/upload` según decisión explícita de la QA y `§3-ter` (no se verifica texto del DOM por ausencia de definición en spec, P2). |
| 8 | Nada fuera de alcance | ✅ | Solo se escribió `tests/e2e/cv.spec.ts` y este reporte (además de actualizar la sección de ejecución de `reports/pom-agent-report-cv.md` por pedido expreso de la QA). |

## 4. Ejecución
- **Comando:** `npx playwright test tests/e2e/cv.spec.ts` *(ejecutado con acceso de red; un primer intento dentro del sandbox aislado falló por `net::ERR_NAME_NOT_RESOLVED`)*
- **Exit code:** `1`
- **Pasados:** `0`
- **Fallidos:** `1`
- **Duración:** `6.0s`
- **Salida literal:**
```text
Running 1 test using 1 worker

  x  1 tests\e2e\cv.spec.ts:6:5 › U2 · REQ-U02 · una imagen (.png) se rechaza al subir CV (6.0s)


  1) tests\e2e\cv.spec.ts:6:5 › U2 · REQ-U02 · una imagen (.png) se rechaza al subir CV ────────────

    Error: REQ-U02 / §3-ter: una imagen debe ser rechazada con status no 2xx

    expect(received).toBe(expected) // Object.is equality

    Expected: false
    Received: true

      18 |     // REQ-U02: «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.»
      19 |     // §3-ter: «Archivo rechazado | una respuesta que no es de éxito (cualquier status que no sea 2xx)»
    > 20 |     expect(respuesta.ok(), 'REQ-U02 / §3-ter: una imagen debe ser rechazada con status no 2xx').toBe(false);
         |                                                                                                 ^
      21 | });
      22 |
        at C:\Users\Sabrina\Documents\qa-automation-portfolio-starter\tests\e2e\cv.spec.ts:20:97
```

## 5. Prueba de control
- **No aplica:** según `automatizar-caso` §3.3, la prueba de control se aplica si un caso negativo da **verde**. Este caso negativo dio **rojo** al detectar la respuesta `2xx` del servidor.

## 6. Fallos clasificados
| Test | Clasificación | REQ / Fuente | Línea textual | Evidencia observada |
|---|---|---|---|---|
| `U2 · REQ-U02 · una imagen (.png) se rechaza al subir CV` | `DISCREPANCIA_FUENTE_PRODUCTO` | `REQ-U02` · `docs/contrato-api.md` §3-ter | «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.» / «Archivo rechazado \| una respuesta que no es de éxito (cualquier status que no sea 2xx)» | Al enviar `imagen.png` (`image/png`, `150.000` bytes) desde `/perfil`, `POST /api/upload` respondió con status `2xx` (`respuesta.ok()` fue `true`, esperando `false`). En `test-results/.../error-context.md` L77 la interfaz mostró `CV subido correctamente`. |

- **No se corrige el test ni se agrega `test.fail()`:** el test coincide con la especificación y la decisión de §3-ter. Queda en rojo para que la QA decida cómo registrarlo (consistente con `BUG-CV-01` reportado en `tests/api/cv.api.spec.ts`).

## 7. No puedo cubrir
- **Texto del mensaje de rechazo en UI:** no especificado en `REQ-U02` (duda `P2` de `docs/casos-cv.md`).
- **Código HTTP exacto de rechazo:** no especificado en la spec (duda `P6` de `docs/casos-cv.md`).
- **Persistencia o apertura del CV:** no existe pantalla ni endpoint que lo muestre (`docs/estrategia-automatizacion.md` §10.5).

## 8. Archivos tocados en este paso
- `tests/e2e/cv.spec.ts` (creado)
- `reports/automatizar-caso-report-cv.md` (creado)
- `reports/pom-agent-report-cv.md` (actualizada la evidencia ejecutable tras la corrida, por instrucción explícita de la QA)

---

**Decisión humana: PENDIENTE**
