# Reporte de @api-agent — POST /api/upload

| | |
|---|---|
| **Fecha** | 2026-11-23 |
| **Modo** | `CONTINUAR` (arquitectura de API existente en el repositorio: `services/`, `tests/fixtures.ts` y `tests/api/`) |
| **Estado** | `CANDIDATO CON HALLAZGOS` |
| **Rúbrica** | 8/8 |
| **Intentos** | 1 de 3 |
| **Decisión humana** | `PENDIENTE` |

## Entradas

| | |
|---|---|
| `OBJETIVO` | Automatizar en API los casos 1, 2, 3, 5 y 6 de `docs/casos-cv.md` contra `POST /api/upload`. El caso 4 se prueba a mano (no automatizado). |
| `FUENTE` | `docs/contrato-api.md` (§0 y §3-ter) |
| `ALCANCE` | `services/cv.service.ts` · `tests/fixtures.ts` · `tests/api/cv.api.spec.ts` · `reports/api-agent-report-cv.md` |
| `ARCHIVO_OBJETIVO` | `tests/api/cv.api.spec.ts` |
| `COMANDO_OBJETIVO` | `npx playwright test tests/api/cv.api.spec.ts` |

## Lista blanca (§0 de la fuente)

`POST /api/login` · `POST /api/enroll` · `GET /api/courses` · `GET /api/auth/me` · `GET /api/progress` · `GET /api/students` · `POST /api/upload`

Usada en esta suite: `POST /api/upload` (multipart/form-data, campo `file`).

## Tabla de trazabilidad

| # | Test (título) | Método + ruta | Dato (en memoria) | Status esperado | REQ | Línea textual del contrato |
|---|---|---|---|---|---|---|
| 1 | `caso 1 · REQ-U02 · una imagen se rechaza con status no 2xx` | `POST /api/upload` | `.png` de 150.000 bytes | no 2xx (`!res.ok()`) | REQ-U02 · §3-ter | §3-ter: «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.» · «Archivo rechazado \| una respuesta que no es de éxito (cualquier status que no sea 2xx)» |
| 2 | `caso 2 · REQ-U02 · un texto se rechaza con status no 2xx` | `POST /api/upload` | `.txt` de 1.024 bytes | no 2xx (`!res.ok()`) | REQ-U02 · §3-ter | §3-ter: «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.» · «Archivo rechazado \| una respuesta que no es de éxito (cualquier status que no sea 2xx)» |
| 3 | `caso 3 · REQ-U03 · un PDF que supera los 2 MB se rechaza con status no 2xx` | `POST /api/upload` | `.pdf` de 2.097.153 bytes | no 2xx (`!res.ok()`) | REQ-U03 · §3-ter | §3-ter: «El tamaño máximo es 2 MB (inclusive).» · «PDF de «apenas más de 2 MB» \| 2.097.153 bytes \| se pasa con las dos formas de contar 2 MB» · «Archivo rechazado \| una respuesta que no es de éxito (cualquier status que no sea 2xx)» |
| 5 | `caso 5 · REQ-U01 · un PDF chico se acepta con status 2xx` | `POST /api/upload` | `.pdf` de 500.000 bytes | 2xx (`res.ok()`) | REQ-U01 · REQ-U02 · §3-ter | §3-ter: «El formulario permite subir un archivo como CV.» · «Solo se aceptan archivos PDF.» · «Archivo aceptado \| una respuesta de éxito (status 2xx)» |
| 6 | `caso 6 · REQ-U03 · un PDF de 2 MB justo se acepta con status 2xx` | `POST /api/upload` | `.pdf` de 2.000.000 bytes | 2xx (`res.ok()`) | REQ-U03 · §3-ter | §3-ter: «El tamaño máximo es 2 MB (inclusive).» · «PDF de «2 MB justo» \| 2.000.000 bytes \| entra con las dos formas de contar 2 MB» · «Archivo aceptado \| una respuesta de éxito (status 2xx)» |

## Rúbrica de verificación

| # | Punto | Resultado |
|---|---|---|
| 1 | Cada test cita un REQ | ✅ REQ-U02 en casos 1 y 2 · REQ-U03 en casos 3 y 6 · REQ-U01 en caso 5 |
| 2 | El REQ existe en `FUENTE` | ✅ REQ-U01, REQ-U02 y REQ-U03 en `docs/contrato-api.md` §3-ter |
| 3 | La ruta está en la lista blanca | ✅ `POST /api/upload` en §0 |
| 4 | El status sale de §0–§3 | ✅ status no 2xx para rechazados y 2xx para aceptados (§3-ter); ninguno copiado de lo observado para forzar verde |
| 5 | Las aserciones dicen qué se rompió | ✅ mensajes explícitos con citas de los REQ y §3-ter |
| 6 | Datos dinámicos no fijados | ✅ no se asumen valores de mensajes, respuestas ni IDs; solo status `respuesta.ok()` |
| 7 | Se respetan las convenciones | ✅ Service Object `CvService` (`subir`), fixture `cv`, tests con formato `caso · REQ · …` |
| 8 | Nada fuera de `ALCANCE` | ✅ solo `services/cv.service.ts`, `tests/fixtures.ts`, `tests/api/cv.api.spec.ts` y este reporte |

**8/8.**

## Ejecución

```
$ npx playwright test tests/api/cv.api.spec.ts

Running 5 tests using 1 worker

  x  1 tests\api\cv.api.spec.ts:8:5 › caso 1 · REQ-U02 · una imagen se rechaza con status no 2xx (2.2s)
  x  2 tests\api\cv.api.spec.ts:17:5 › caso 2 · REQ-U02 · un texto se rechaza con status no 2xx (705ms)
  x  3 tests\api\cv.api.spec.ts:26:5 › caso 3 · REQ-U03 · un PDF que supera los 2 MB se rechaza con status no 2xx (1.9s)
  ok 4 tests\api\cv.api.spec.ts:36:5 › caso 5 · REQ-U01 · un PDF chico se acepta con status 2xx (1.1s)
  ok 5 tests\api\cv.api.spec.ts:46:5 › caso 6 · REQ-U03 · un PDF de 2 MB justo se acepta con status 2xx (1.7s)

  3 failed
    tests\api\cv.api.spec.ts:8:5 › caso 1 · REQ-U02 · una imagen se rechaza con status no 2xx ──────
    tests\api\cv.api.spec.ts:17:5 › caso 2 · REQ-U02 · un texto se rechaza con status no 2xx ───────
    tests\api\cv.api.spec.ts:26:5 › caso 3 · REQ-U03 · un PDF que supera los 2 MB se rechaza con status no 2xx 
  2 passed (12.0s)
EXIT CODE: 1
```

Primer error (Caso 1):

```
Error: REQ-U02 / §3-ter: una imagen debe ser rechazada con status no 2xx

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true

  12 |     // REQ-U02: «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.»
  13 |     // §3-ter: «Archivo rechazado | una respuesta que no es de éxito (cualquier status que no sea 2xx)»
> 14 |     expect(respuesta.ok(), 'REQ-U02 / §3-ter: una imagen debe ser rechazada con status no 2xx').toBe(false);
```

## Fallos clasificados

| Test | Clasificación | REQ | Línea textual | Evidencia |
|---|---|---|---|---|
| Caso 1 · REQ-U02 | `DISCREPANCIA_CONTRATO_PRODUCTO` | REQ-U02 | «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.» | El producto devolvió `200` (éxito) al subir un `.png` de 150.000 bytes (`respuesta.ok()` fue `true`). |
| Caso 2 · REQ-U02 | `DISCREPANCIA_CONTRATO_PRODUCTO` | REQ-U02 | «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.» | El producto devolvió `200` (éxito) al subir un `.txt` de 1.024 bytes (`respuesta.ok()` fue `true`). |
| Caso 3 · REQ-U03 | `DISCREPANCIA_CONTRATO_PRODUCTO` | REQ-U03 | «El tamaño máximo es 2 MB (inclusive).» | El producto devolvió `200` (éxito) al subir un `.pdf` de 2.097.153 bytes (`respuesta.ok()` fue `true`). |

**No se corrige:** La suite de tests está correctamente implementada según la especificación y el contrato. El backend de la aplicación no está aplicando las validaciones de tipo de archivo ni de tamaño máximo en `POST /api/upload`, aceptando cualquier archivo con status `200`.

**Sobre `test.fail()`:** No se agrega en el código; de acuerdo a las reglas del repositorio (`criterio-qa.md`), marcar fallos esperados o bugs conocidos corresponde a la decisión de la QA.

## No puedo cubrir

| Qué | Motivo |
|---|---|
| Caso 4 (`.pdf` de 2.5 MB) | Excluido por definición de QA para prueba manual (`docs/casos-cv.md` §Casos de prueba). |
| Campos `message`, `filename`, `type`, `sizeBytes` | Excluidos por instrucción explícita del plan aprobado: provienen de la observación en Network, no de la especificación funcional. |
| Texto de los mensajes de respuesta | La spec no fija los mensajes de éxito ni de rechazo (`POR CONFIRMAR (P1/P2)`). |
| Código de status HTTP exacto en rechazo | La spec indica que debe ser rechazado, pero no define el status HTTP específico (`POR CONFIRMAR (P6)`). |
| Persistencia del CV subido | La API no expone un endpoint para consultar el archivo guardado en el perfil. |

## Archivos tocados

| Archivo | Cambio |
|---|---|
| `services/cv.service.ts` | Creado. Define la clase `CvService` con el método `subir(nombre, mimeType, buffer)`. |
| `tests/fixtures.ts` | Modificado. Importa `CvService` y añade la fixture `cv` sin alterar fixtures previas. |
| `tests/api/cv.api.spec.ts` | Creado. Implementa los casos 1, 2, 3, 5 y 6 con creación de archivos en memoria. |
| `reports/api-agent-report-cv.md` | Creado. Reporte completo de ejecución, trazabilidad y fallos clasificados. |

---

**Decisión humana: PENDIENTE**
