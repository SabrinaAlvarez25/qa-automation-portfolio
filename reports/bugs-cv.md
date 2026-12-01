# Bugs — Subida de CV (`Academia sin Humo`)

> Redactado con la skill `reportar-bug` (`.agents/skills/reportar-bug/SKILL.md`).
> Fuente: `docs/casos-cv.md` (`REQ-U02`, `REQ-U03`) y `docs/contrato-api.md` §3-ter.
> La severidad la decide la QA.

---

## BUG-CV-01 · Acepta archivos que no son PDF

| | |
|---|---|
| **Dónde** | `POST /api/upload` (`https://playground.calidadsinhumo.com/api/upload`) y pantalla `/perfil` (`https://playground.calidadsinhumo.com/perfil`) |
| **Dato** | **API (23/11/2026):** `imagen.png` (`image/png`, `Buffer.alloc(150_000)`) y `texto.txt` (`text/plain`, `Buffer.alloc(1_024)`) en el campo `file` (`multipart/form-data`) · **Pantalla (01/12/2026):** `imagen.png` (`image/png`, `Buffer.alloc(150_000)`) · **Pruebas a mano (20/11/2026 y 22/11/2026):** un `.png` y un `.txt` |
| **Fecha y quién lo vio** | `20/11/2026` (`.png` a mano), `22/11/2026` (`.txt` a mano), `23/11/2026` (API, casos 1 y 2 de `tests/api/cv.api.spec.ts`) y `01/12/2026` (pantalla `/perfil`, `tests/e2e/cv.spec.ts`) · Sabrina Alvarez (QA) |
| **Severidad** | **Alta** — decidida por Sabrina Alvarez (QA) el 01/12/2026. Razón: es mi riesgo principal (§10.1). La estudiante sube una imagen o un texto, la página le dice «CV subido correctamente» y cree que su CV quedó cargado: puede perder una oportunidad sin saberlo. Además, la academia recibe archivos que no son PDF. |

**Esperado** — `docs/casos-cv.md` (`REQ-U02`, copiado textual de la spec §9) y `docs/contrato-api.md` §3-ter:

> *"REQ-U02: «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.»"*

`docs/contrato-api.md` §3-ter («Cómo leo los REQ para la API — decisiones mías (23/11/2026)»):

> *"Archivo rechazado | una respuesta que **no es de éxito** (cualquier status que no sea 2xx) | REQ-U02 y U03 dicen *"rechazado"*, pero no dicen con qué status. No invento uno (P6 de `docs/casos-cv.md`)"*

*(El texto del mensaje de rechazo en UI sigue `POR CONFIRMAR (P2)` y el código HTTP específico en rechazo sigue `POR CONFIRMAR (P6)` en `docs/casos-cv.md`).*

**Obtenido** — copiado textual de las evidencias:

1. **`reports/api-agent-report-cv.md` · corrida de API del `23/11/2026` (casos 1 y 2):**

```text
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

```text
Error: REQ-U02 / §3-ter: una imagen debe ser rechazada con status no 2xx

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true

  12 |     // REQ-U02: «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.»
  13 |     // §3-ter: «Archivo rechazado | una respuesta que no es de éxito (cualquier status que no sea 2xx)»
> 14 |     expect(respuesta.ok(), 'REQ-U02 / §3-ter: una imagen debe ser rechazada con status no 2xx').toBe(false);
```

Registro de fallos en `reports/api-agent-report-cv.md`:
- `Caso 1 · REQ-U02`: `El producto devolvió 200 (éxito) al subir un .png de 150.000 bytes (respuesta.ok() fue true).`
- `Caso 2 · REQ-U02`: `El producto devolvió 200 (éxito) al subir un .txt de 1.024 bytes (respuesta.ok() fue true).`

2. **`reports/automatizar-caso-report-cv.md` · corrida E2E en `/perfil` del `01/12/2026`:**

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

Y en `test-results\e2e-cv-U2-·-REQ-U02-·-una-imagen-png-se-rechaza-al-subir-CV\error-context.md` (citado en `reports/automatizar-caso-report-cv.md` §6): la interfaz mostró `CV subido correctamente`.

3. **`docs/contrato-api.md` §3-ter · «Status observado» (pruebas a mano del `20/11/2026` y `22/11/2026`):**

> `Status observado | 200 con un PDF, un .png, un .txt y un PDF de 2.274.274 bytes — 20/11/2026 y 22/11/2026`

*(En `docs/estrategia-automatizacion.md` §10.3: «el 20/11/2026 una imagen .png respondió 200 y «CV subido correctamente»», «el 22/11/2026 un .txt respondió 200 y «CV subido correctamente»).*

**Para reproducirlo:**

```bash
npx playwright test tests/api/cv.api.spec.ts
npx playwright test tests/e2e/cv.spec.ts
```

Pasos manuales equivalentes en pantalla *(armados desde la dirección `/perfil`, `evidence/perfil-form.html` y los datos anteriores; no ejecutados en este turno al redactar el reporte)*:
1. Abrir `https://playground.calidadsinhumo.com/perfil`.
2. Seleccionar en el campo `Archivo (PDF, máx 2 MB)` un archivo `imagen.png` (`image/png`, `150.000` bytes) o `texto.txt` (`text/plain`, `1.024` bytes).
3. Hacer clic en `Subir CV` y observar la respuesta de `POST /api/upload` en Network.

**Estado en la suite:** los tests están marcados con `test.fail()` por decisión de la QA en `tests/api/cv.api.spec.ts` (casos 1 y 2) y `tests/e2e/cv.spec.ts` (caso `U2`). Cuando el bug se corrija, pasarán y Playwright los reportará como *expected to fail* para retirar la marca.

---

## BUG-CV-02 · Acepta un PDF de más de 2 MB

| | |
|---|---|
| **Dónde** | `POST /api/upload` (`https://playground.calidadsinhumo.com/api/upload`) |
| **Dato** | **API (23/11/2026):** `cv-grande.pdf` (`application/pdf`, `Buffer.alloc(2_097_153)`) en el campo `file` (`multipart/form-data`) · **Prueba a mano (20/11/2026):** PDF de `2.274.274` bytes · **Prueba a mano, caso 4 (01/12/2026):** `pdf-prueba-2.5MB.pdf`, PDF de prueba de `2.621.440` bytes (2,5 MB con las dos formas de contar), no es un CV real |
| **Fecha y quién lo vio** | `20/11/2026` (prueba a mano, PDF de `2.274.274` bytes) y `23/11/2026` (API, caso 3 de `tests/api/cv.api.spec.ts`, PDF de `2.097.153` bytes) y `01/12/2026` (prueba a mano del caso 4 en `/perfil`, PDF de `2.621.440` bytes) · Sabrina Alvarez (QA) |
| **Severidad** | **Alta** — decidida por Sabrina Alvarez (QA) el 01/12/2026. Razón: no respeta el límite de REQ-U03 y la academia recibe archivos más pesados de lo permitido. Es coherente con mis riesgos del paso 4, donde este riesgo (R2) es ALTO. |

**Esperado** — `docs/casos-cv.md` (`REQ-U03`, copiado textual de la spec §9) y `docs/contrato-api.md` §3-ter:

> *"REQ-U03: «El tamaño máximo es 2 MB (inclusive). Un archivo de 2.5 MB debe rechazarse.»"*

`docs/contrato-api.md` §3-ter («Cómo leo los REQ para la API — decisiones mías (23/11/2026)»):

> *"Archivo rechazado | una respuesta que **no es de éxito** (cualquier status que no sea 2xx) | REQ-U02 y U03 dicen *"rechazado"*, pero no dicen con qué status. No invento uno (P6 de `docs/casos-cv.md`)"*
> *"PDF de «apenas más de 2 MB» | **2.097.153 bytes** | se pasa con las dos formas de contar 2 MB"*

*(El borde exacto entre `2.000.000` y `2.097.152` bytes sigue `POR CONFIRMAR (P3)` en `docs/casos-cv.md` y `docs/contrato-api.md` §3-ter).*

**Obtenido** — copiado textual de las evidencias:

1. **`reports/api-agent-report-cv.md` · corrida de API del `23/11/2026` (caso 3):**

```text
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

Registro de fallo en `reports/api-agent-report-cv.md`:
- `Caso 3 · REQ-U03`: `El producto devolvió 200 (éxito) al subir un .pdf de 2.097.153 bytes (respuesta.ok() fue true).`

2. **`docs/contrato-api.md` §3-ter · «Status observado» (prueba a mano del `20/11/2026`):**

> `Status observado | 200 con un PDF, un .png, un .txt y un PDF de 2.274.274 bytes — 20/11/2026 y 22/11/2026`

*(En `docs/estrategia-automatizacion.md` §10.3: «el 20/11/2026 un PDF de 2.274.274 bytes respondió 200 y «CV subido correctamente»).*

3. **Prueba a mano del caso 4 · `01/12/2026` (`docs/casos-cv.md`, sección «Caso 4 · probado a mano»):** es el ejemplo exacto que nombra la spec («Un archivo de 2.5 MB debe rechazarse»).

> Resultado: la pantalla mostró «CV subido correctamente» y POST /api/upload respondió 200 OK.

Copiado de la pestaña Network de DevTools: `Request URL https://playground.calidadsinhumo.com/api/upload` · `Request Method POST` · `Status Code 200 OK` · `Date Tue, 01 Dec 2026 18:16:13 GMT` · `Content-Length 2621639` (el pedido completo: el archivo de `2.621.440` bytes más el envoltorio del formulario).

**Para reproducirlo:**

```bash
npx playwright test tests/api/cv.api.spec.ts
```

Pasos manuales equivalentes en pantalla *(armados desde la dirección `/perfil`, `evidence/perfil-form.html` y los datos anteriores; no ejecutados en este turno al redactar el reporte)*:
1. Abrir `https://playground.calidadsinhumo.com/perfil`.
2. Seleccionar en el campo `Archivo (PDF, máx 2 MB)` un archivo PDF mayor a 2 MB (`2.097.153`, `2.274.274` o `2.621.440` bytes).
3. Hacer clic en `Subir CV` y observar la respuesta de `POST /api/upload` en Network.

**Estado en la suite:** el caso 3 está marcado con `test.fail()` por decisión de la QA en `tests/api/cv.api.spec.ts`. Cuando el bug se corrija, pasará y Playwright lo reportará como *expected to fail* para retirar la marca.

---

## Hallazgos que no son bugs

| Qué se observó | Fecha · quién | Por qué no es bug |
|---|---|---|
| Enviar sin archivo responde `500` | `20/11/2026` · Sabrina Alvarez (QA) | `docs/estrategia-automatizacion.md` §10.2 («Ideas sin fuente»): la spec §9 no define qué debe pasar si se envía el formulario sin seleccionar archivo. |
| El selector de archivos no filtra por PDF | `20/11/2026` · Sabrina Alvarez (QA) | `docs/estrategia-automatizacion.md` §10.2 («Ideas sin fuente»): la spec §9 exige rechazar archivos que no sean PDF, pero no especifica un filtro `accept` en el selector HTML (`evidence/perfil-form.html` L5–8). |

---

## SIN COMPROBAR

- **Archivo `.jpg` (`BUG-CV-01`):** la fila `U2` menciona `.png o .jpg`, pero la evidencia registrada prueba `.png` y `.txt`; un archivo `.jpg` queda `SIN COMPROBAR`.
- **Salida detallada del error individual para los casos 2 y 3 en `reports/api-agent-report-cv.md`:** el reporte de corrida copia completo únicamente el *Primer error (Caso 1)*; el detalle individual del assertion error para `texto.txt` (caso 2) y `cv-grande.pdf` de `2.097.153` bytes (caso 3) proviene de la tabla «Fallos clasificados» de `reports/api-agent-report-cv.md`, no de la traza individual de stdout.
- **Body JSON completo de `POST /api/upload` en las corridas automatizadas de falla (`23/11/2026` y `01/12/2026`):** las aserciones evalúan `respuesta.ok()`; el body completo devuelto en esas corridas no está copiado en los reportes (`SIN COMPROBAR`), aunque el texto en pantalla `CV subido correctamente` sí consta en `error-context.md` (01/12/2026) y en las pruebas a mano del 20/11/2026 y 22/11/2026.
- **PDF de `2.097.153` bytes desde pantalla `/perfil` (`BUG-CV-02`):** `BUG-CV-02` está comprobado por API con `2.097.153` bytes (`23/11/2026`) y a mano con `2.274.274` bytes (`20/11/2026`) y `2.621.440` bytes (caso 4, `01/12/2026`); un PDF de `2.097.153` bytes por test E2E en `/perfil` queda `SIN COMPROBAR`. *(El caso 4 de `2.5 MB` quedó COMPROBADO a mano el 01/12/2026: ver «Obtenido», punto 3.)*
- **Rango exacto del borde de 2 MB (`2.000.001` a `2.097.152` bytes):** el borde sigue `POR CONFIRMAR (P3)` en `docs/casos-cv.md` y `docs/contrato-api.md` §3-ter (`SIN COMPROBAR`).
- **Corrida posterior a `test.fail()` en `tests/e2e/cv.spec.ts`:** COMPROBADA. El 01/12/2026 la QA lo corrió 3 veces seguidas (`npx playwright test tests/e2e/cv.spec.ts --repeat-each=3`): `3 passed`, las 3 veces falló como se esperaba por BUG-CV-01.
- **Pasos manuales de reproducción armados arriba:** no fueron ejecutados en este turno al redactar este reporte.
