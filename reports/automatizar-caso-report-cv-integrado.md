# Reporte de `automatizar-caso` — Subida de CV integrado (U1)

## 1. Fila del backlog
- **Fuente:** `docs/estrategia-automatizacion.md` §10.3, fila `U1`
- **Candidato:** `Un PDF válido de menos de 2 MB se acepta`
- **REQ:** `REQ-U01 · REQ-U02`
- **Decisión (mía):** `AUTOMATIZAR YA` (firmada por Sabrina Alvarez el `22/11/2026`, `6 de 6`, estabilidad `SIN CONTEXTO`)

## 2. Plan aprobado
- **Caso:** Caso 5 de `docs/casos-cv.md` · Ítem `U1` · `REQ-U01 · REQ-U02`
- **Archivo objetivo:** `tests/integrado/cv-consistencia.spec.ts`
- **Patrón integrado:** la pantalla establece los datos dinámicos (`nombreArchivo = cv-${Date.now()}.pdf` y `tamanoBytes = 500_000`, `Buffer.alloc(500_000)`, `application/pdf`) y los envía mediante `perfilPage.subirCv(...)`; se captura la respuesta de `POST /api/upload` con `page.waitForResponse` en `Promise.all`.
- **Verificación:**
  - `respuesta.ok()` es `true` (status `2xx`), citando `REQ-U01`, `REQ-U02` y `docs/contrato-api.md` §3-ter.
  - `cuerpo.filename` coincide con `nombreArchivo` y `cuerpo.sizeBytes` coincide con `tamanoBytes` (lo esperado proviene de la otra capa, sin valores literales fijos ni copiados de pantalla).
  - No revisa el texto del mensaje de éxito (duda P1 de `docs/casos-cv.md`).
  - Sin esperas fijas ni `test.fail()`.
  - Comentario de cabecera con dato compartido, qué demuestra cada capa y qué no demuestra el conjunto.

## 3. Trazabilidad (8/8)
| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cita ítem y REQ de la fila | ✅ | Cabecera y título en `tests/integrado/cv-consistencia.spec.ts` (`U1 · REQ-U01 · REQ-U02`). |
| 2 | El REQ existe en la fuente | ✅ | `REQ-U01` y `REQ-U02` en `docs/casos-cv.md` L8–9 y `docs/contrato-api.md` L193–194. |
| 3 | Lo esperado sale de la fuente y de la otra capa | ✅ | Status `2xx` de `REQ-U01`/`REQ-U02`/`§3-ter`; `filename` y `sizeBytes` verificados contra los datos dinámicos generados en pantalla (`nombreArchivo` y `tamanoBytes`). |
| 4 | Usa la fixture | ✅ | Usa `{ page, perfilPage }` de `tests/fixtures.ts` (sin `new PerfilPage`). |
| 5 | Ningún locator fuera del Page Object | ✅ | Toda interacción de pantalla pasa por `perfilPage.subirCv(...)` de `pages/perfil.page.ts`. |
| 6 | Ninguna espera fija | ✅ | Cero `waitForTimeout`/`sleep`; usa `page.waitForResponse` en `Promise.all` y autoespera de Playwright. |
| 7 | Criterio de aserción | ✅ | Aserciones sobre `respuesta.ok()`, `cuerpo.filename` y `cuerpo.sizeBytes` según decisión explícita de la QA para flujo integrado (sin leer ni afirmar texto de mensaje en DOM por P1). |
| 8 | Nada fuera de alcance | ✅ | Solo se crearon `tests/integrado/cv-consistencia.spec.ts` y este reporte. |

## 4. Ejecución
- **Comando:** `npx playwright test tests/integrado/cv-consistencia.spec.ts` *(ejecutado con acceso de red; un primer intento dentro del sandbox aislado falló por `net::ERR_NAME_NOT_RESOLVED`)*
- **Exit code:** `0`
- **Pasados:** `1`
- **Fallidos:** `0`
- **Duración:** `4.5s`
- **Salida literal:**
```text
Running 1 test using 1 worker

  ok 1 tests\integrado\cv-consistencia.spec.ts:34:5 › U1 · REQ-U01 · REQ-U02 · la respuesta de POST /api/upload refleja el nombre y tamaño elegidos en pantalla (3.0s)

  1 passed (4.5s)
```

## 5. Prueba de control
- **No aplica:** `U1` es un caso positivo (la prueba de control de `automatizar-caso` §3.3 aplica cuando un caso negativo da verde).

## 6. Fallos clasificados
- Ninguno (`0` fallos).

## 7. No puedo cubrir / qué no demuestra el conjunto
- **Persistencia del CV subido:** no hay pantalla ni endpoint para comprobar que el CV quedó guardado (al recargar `/perfil` no aparece y `GET /api/upload` responde `405`, observado el `01/12/2026`).
- **Validez interna del PDF:** el test envía un `Buffer` en memoria con extensión `.pdf` y `application/pdf`; no demuestra que el sistema inspeccione el contenido real de un PDF (duda P4 de `docs/casos-cv.md`).
- **Texto del mensaje de éxito en pantalla:** no definido en la spec (duda P1 de `docs/casos-cv.md`).

## 8. Archivos tocados en este paso
- `tests/integrado/cv-consistencia.spec.ts` (creado)
- `reports/automatizar-caso-report-cv-integrado.md` (creado)

---

**Decisión humana: PENDIENTE**
