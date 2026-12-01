import { test, expect } from '../fixtures';

// Caso 1 · Ítem U2 · REQ-U02
// Fuente: docs/estrategia-automatizacion.md §10.3, docs/casos-cv.md y docs/contrato-api.md §3-ter.

test('U2 · REQ-U02 · una imagen (.png) se rechaza al subir CV', async ({ page, perfilPage }) => {
    test.fail(); // BUG-CV-01, visto el 01/12/2026: por pantalla, la página acepta un .png (respuesta de éxito y «CV subido correctamente»).
    const archivo = Buffer.alloc(150_000);

    // ACTUAR
    const [respuesta] = await Promise.all([
        page.waitForResponse(
            (res) => res.url().includes('/api/upload') && res.request().method() === 'POST',
        ),
        perfilPage.subirCv('imagen.png', 'image/png', archivo),
    ]);

    // VERIFICAR
    // REQ-U02: «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.»
    // §3-ter: «Archivo rechazado | una respuesta que no es de éxito (cualquier status que no sea 2xx)»
    expect(respuesta.ok(), 'REQ-U02 / §3-ter: una imagen debe ser rechazada con status no 2xx').toBe(false);
});
