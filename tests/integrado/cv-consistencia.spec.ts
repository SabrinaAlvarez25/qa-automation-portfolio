import { test, expect } from '../fixtures';

/**
 * Proyecto final · Flujo integrado UI → API (Subida de CV)
 *
 * Caso 5 · Ítem U1 · REQ-U01 · REQ-U02
 * Fuente: docs/estrategia-automatizacion.md §10.3, docs/casos-cv.md y docs/contrato-api.md §3-ter.
 *   REQ-U01  El formulario permite subir un archivo como CV.
 *   REQ-U02  Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.
 *
 * El endpoint POST /api/upload no está documentado: se observó en Network el 20/11/2026
 * y quedó registrado en docs/contrato-api.md §0 y §3-ter.
 *
 * Patrón: la pantalla establece los datos dinámicos → el servidor tiene que reflejarlos.
 * Dato compartido: el nombre (`cv-<Date.now()>.pdf`) y el tamaño (`500_000` bytes) del archivo.
 * Nace en la pantalla al enviarlo con `perfilPage.subirCv(...)` (pages/perfil.page.ts, fixture
 * `perfilPage` en tests/fixtures.ts) y el servidor debe devolver los mismos valores en `filename`
 * y `sizeBytes` de la respuesta de `POST /api/upload`.
 *
 * Qué demuestra cada capa:
 *   - Pantalla (/perfil): permite seleccionar el archivo PDF y enviarlo a `POST /api/upload`.
 *   - Servidor (POST /api/upload): acepta el PDF válido (status 2xx) y refleja el nombre y tamaño
 *     recibidos desde la pantalla.
 *
 * Qué NO demuestra el conjunto:
 *   1. Que el CV quede guardado, porque no hay pantalla ni endpoint para verlo (al recargar /perfil
 *      no aparece y GET /api/upload responde 405, observado el 01/12/2026).
 *   2. Que el archivo sea un PDF real por dentro (el test genera un Buffer en memoria y la spec
 *      no define cómo el sistema valida el contenido interno de un PDF).
 *
 * No revisa el texto del mensaje en pantalla: la spec no lo fija (duda P1 de docs/casos-cv.md).
 */

test('U1 · REQ-U01 · REQ-U02 · la respuesta de POST /api/upload refleja el nombre y tamaño elegidos en pantalla', async ({ page, perfilPage }) => {
    // 1 · El dato dinámico compartido nace en la pantalla
    const nombreArchivo = `cv-${Date.now()}.pdf`;
    const tamanoBytes = 500_000;
    const archivo = Buffer.alloc(tamanoBytes);

    // 2 · ACTUAR desde la pantalla y capturar la respuesta del servidor
    const [respuesta] = await Promise.all([
        page.waitForResponse(
            (res) => res.url().includes('/api/upload') && res.request().method() === 'POST',
        ),
        perfilPage.subirCv(nombreArchivo, 'application/pdf', archivo),
    ]);

    // 3 · VERIFICAR · el servidor acepta el archivo y refleja los datos enviados desde la pantalla
    // REQ-U01: «El formulario permite subir un archivo como CV.»
    // REQ-U02: «Solo se aceptan archivos PDF.»
    // §3-ter: «Archivo aceptado | una respuesta de éxito (status 2xx)»
    expect(respuesta.ok(), 'REQ-U01 / REQ-U02 / §3-ter: un PDF válido menor a 2 MB debe aceptarse con status 2xx').toBe(true);

    const cuerpo = await respuesta.json();
    expect(cuerpo.filename, 'Integrado: el servidor debe reflejar el nombre enviado desde la pantalla').toBe(nombreArchivo);
    expect(cuerpo.sizeBytes, 'Integrado: el servidor debe reflejar el tamaño enviado desde la pantalla').toBe(tamanoBytes);

    // 4 · Limpieza: NO APLICA. No existe pantalla ni endpoint para consultar o eliminar CVs subidos.
});
