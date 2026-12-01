# Reporte del Agente POM — Subida de CV

## 1. Resultado
`12/12 EN RÚBRICA · EJECUCIÓN CON EXIT CODE 1` — Los locators y métodos de `PerfilPage` funcionaron contra `/perfil` (navegación, carga de archivo y clic en «Subir CV» dispararon `POST /api/upload`), pero `npx playwright test tests/e2e/cv.spec.ts` terminó con `exit code 1` por una discrepancia entre `REQ-U02` y la respuesta `2xx` del producto (causa ajena al POM). Según la regla de la skill (`VERIFICACIÓN SUPERADA` requiere `12/12` y `exit code 0`), no se marca como `VERIFICACIÓN SUPERADA`.

## 2. Datos
- **Intento:** 1 de 1 (creación inicial + actualización de ejecución tras `automatizar-caso`)
- **POM:** `pages/perfil.page.ts`
- **TEST:** `tests/e2e/cv.spec.ts`
- **EVIDENCIA_HTML:** `evidence/perfil-form.html`
- **MAPA:** `docs/mapa-selectores.md` *(sin filas para `/perfil`)*
- **URL:** `/perfil`
- **REFERENCIA:** `pages/registro.page.ts`

## 3. Rúbrica
| Criterio | Puntaje | Detalle / Líneas citadas |
|---|---|---|
| Locators | 3/3 | Todos semánticos (`getByLabel`, `getByRole`), trazados a `evidence/perfil-form.html` y declarados como `SIN FILA` en `docs/mapa-selectores.md` (L18–19). |
| Aserciones fuera | 3/3 | Cero `expect`, ningún método `verificarX`, ambos locators expuestos como propiedades `readonly` (L13–14). |
| Estructura | 3/3 | Molde completo: `readonly page: Page` (L12), locators `readonly` (L13–14) inicializados en constructor (L16–20), clase única `PerfilPage` para `/perfil` (L11–34). |
| Acciones | 3/3 | `goto()` independiente con ruta relativa `'/perfil'` (L22–24), método `subirCv(nombre, mimeType, buffer)` con parámetros y sin navegación interna ni esperas fijas (L26–33). |
| **Total** | **12/12** | **Rúbrica estática completa (pendiente ejecución)** |

## 4. Origen de los locators
| Propiedad | Locator | Línea HTML | Fila del mapa |
|---|---|---|---|
| `archivo` | `page.getByLabel('Archivo (PDF, máx 2 MB)')` | `evidence/perfil-form.html` L5–8 | `SIN FILA` |
| `botonSubirCv` | `page.getByRole('button', { name: 'Subir CV' })` | `evidence/perfil-form.html` L8–10 | `SIN FILA` |

## 5. Evidencia ejecutable
- **Comando:** `npx playwright test tests/e2e/cv.spec.ts`
- **Exit code:** `1`
- **Pasados:** `0`
- **Fallidos:** `1`
- **Duración:** `6.0s`
- **Salida del runner:**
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
- **Lectura del fallo:** el fallo ocurre recién en la aserción de respuesta (`tests/e2e/cv.spec.ts:20`), no en el POM ni en los locators. `PerfilPage.goto()`, `archivo.setInputFiles(...)` y `botonSubirCv.click()` encontraron los elementos en `/perfil` y enviaron `POST /api/upload`. *(Nota de corrida: en el primer intento dentro del sandbox aislado falló por `net::ERR_NAME_NOT_RESOLVED`; se re-ejecutó fuera del sandbox por acceso de red).*
- **Control que no opina:**
  `git grep -n "new PerfilPage(page)" tests/e2e/cv.spec.ts tests/fixtures.ts`
  ```text
  tests/fixtures.ts:34:        const perfilPage = new PerfilPage(page);
  ```
  *(Una línea, en la fixture `tests/fixtures.ts`).*

## 6. Cambios por intento
- **Intento 1:** Se crearon `pages/perfil.page.ts` y `reports/pom-agent-report-cv.md`. Tras crear `tests/e2e/cv.spec.ts` en `automatizar-caso` y correr `npx playwright test tests/e2e/cv.spec.ts`, se actualizó la sección 5 (y secciones 1, 2, 7 y 8) con la evidencia de ejecución real. No se modificó `reports/pom-agent-report.md`.

## 7. Alcance
- **Qué no demuestra este reporte:**
  - Aunque los locators `archivo` y `botonSubirCv` funcionaron contra `/perfil` en esta corrida, el test terminó en rojo por comportamiento del producto (aceptó `.png` con status 2xx).
  - No demuestra que el backend valide correctamente archivos ni cubre elementos fuera de `evidence/perfil-form.html` (como mensajes de respuesta tras el envío).
  - La estabilidad a largo plazo de los locators marcados `SIN FILA` queda pendiente de registro y decisión de la QA en `docs/mapa-selectores.md`.

## 8. Estado
- **Estado:** `CANDIDATO` *(ejecutado; el fallo del test corresponde a discrepancia producto/spec, no al POM)*
- **Decisión humana:** `PENDIENTE` (la palabra `ACEPTADO` no la escribe la IA; la decide la QA).
