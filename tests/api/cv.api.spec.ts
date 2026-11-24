import { test, expect } from '../fixtures';

// POST /api/upload · Casos 1, 2, 3, 5 y 6 de docs/casos-cv.md.
// Fuente: docs/contrato-api.md §0 y §3-ter.
// El caso 4 se prueba a mano (no automatizado).
// Los archivos se crean en memoria durante el test.

test('caso 1 · REQ-U02 · una imagen se rechaza con status no 2xx', async ({ cv }) => {
    test.fail(); // BUG-CV-01, visto el 23/11/2026: el servidor acepta un .png (respuesta de éxito).
    const archivo = Buffer.alloc(150_000);
    const respuesta = await cv.subir('imagen.png', 'image/png', archivo);

    // REQ-U02: «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.»
    // §3-ter: «Archivo rechazado | una respuesta que no es de éxito (cualquier status que no sea 2xx)»
    expect(respuesta.ok(), 'REQ-U02 / §3-ter: una imagen debe ser rechazada con status no 2xx').toBe(false);
});

test('caso 2 · REQ-U02 · un texto se rechaza con status no 2xx', async ({ cv }) => {
    test.fail(); // BUG-CV-01, visto el 23/11/2026: el servidor acepta un .txt (respuesta de éxito).
    const archivo = Buffer.alloc(1_024);
    const respuesta = await cv.subir('texto.txt', 'text/plain', archivo);

    // REQ-U02: «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.»
    // §3-ter: «Archivo rechazado | una respuesta que no es de éxito (cualquier status que no sea 2xx)»
    expect(respuesta.ok(), 'REQ-U02 / §3-ter: un texto debe ser rechazado con status no 2xx').toBe(false);
});

test('caso 3 · REQ-U03 · un PDF que supera los 2 MB se rechaza con status no 2xx', async ({ cv }) => {
    test.fail(); // BUG-CV-02, visto el 23/11/2026: el servidor acepta un PDF de 2.097.153 bytes (respuesta de éxito).
    const archivo = Buffer.alloc(2_097_153);
    const respuesta = await cv.subir('cv-grande.pdf', 'application/pdf', archivo);

    // REQ-U03: «El tamaño máximo es 2 MB (inclusive).»
    // §3-ter: «PDF de «apenas más de 2 MB» | 2.097.153 bytes | se pasa con las dos formas de contar 2 MB»
    // §3-ter: «Archivo rechazado | una respuesta que no es de éxito (cualquier status que no sea 2xx)»
    expect(respuesta.ok(), 'REQ-U03 / §3-ter: un PDF de más de 2 MB debe ser rechazado con status no 2xx').toBe(false);
});

test('caso 5 · REQ-U01 · un PDF chico se acepta con status 2xx', async ({ cv }) => {
    const archivo = Buffer.alloc(500_000);
    const respuesta = await cv.subir('cv-chico.pdf', 'application/pdf', archivo);

    // REQ-U01: «El formulario permite subir un archivo como CV.»
    // REQ-U02: «Solo se aceptan archivos PDF.»
    // §3-ter: «Archivo aceptado | una respuesta de éxito (status 2xx)»
    expect(respuesta.ok(), 'REQ-U01 / §3-ter: un PDF de 500.000 bytes debe ser aceptado con status 2xx').toBe(true);
});

test('caso 6 · REQ-U03 · un PDF de 2 MB justo se acepta con status 2xx', async ({ cv }) => {
    const archivo = Buffer.alloc(2_000_000);
    const respuesta = await cv.subir('cv-2mb.pdf', 'application/pdf', archivo);

    // REQ-U03: «El tamaño máximo es 2 MB (inclusive).»
    // §3-ter: «PDF de «2 MB justo» | 2.000.000 bytes | entra con las dos formas de contar 2 MB»
    // §3-ter: «Archivo aceptado | una respuesta de éxito (status 2xx)»
    expect(respuesta.ok(), 'REQ-U03 / §3-ter: un PDF de 2.000.000 bytes debe ser aceptado con status 2xx').toBe(true);
});
