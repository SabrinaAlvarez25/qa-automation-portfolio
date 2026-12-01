# Casos de prueba — Subida de CV

**Página:** `https://playground.calidadsinhumo.com/perfil`
**Fuente:** sección 9 de `https://playground.calidadsinhumo.com/documentacion`
**Fecha:** 23/11/2026 · **Responsable:** Sabrina Alvarez

## Lo que dice la spec (copiado textual)
- **REQ-U01:** «El formulario permite subir un archivo como CV.»
- **REQ-U02:** «Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.»
- **REQ-U03:** «El tamaño máximo es 2 MB (inclusive). Un archivo de 2.5 MB debe rechazarse.»

## Cómo los hice
Con la skill `derivar-casos-de-hu`, por partes: de qué se trata la página, reglas, dudas, riesgos y casos. Revisé cada parte antes de seguir. Lo que corregí:
- Saqué «subir sin archivo»: en mi alcance dije que no lo pruebo porque la spec no dice qué debería pasar.
- Separé «más de 2 MB» y «2.5 MB», que la IA había juntado en una sola regla.
- Agregué mi propia duda (P6), sobre el servidor, que la IA no podía hacer.
- Subí la gravedad de «rechaza un PDF de 2 MB justo» a ALTO, como en mi backlog.

## Dudas que deja la spec
| P | La duda | De qué frase sale |
|---|---|---|
| P1 | ¿Qué mensaje aparece cuando el CV se sube bien? | SIN FRAGMENTO (la spec no fija ningún mensaje) |
| P2 | ¿Qué mensaje aparece cuando se rechaza? | «debe ser rechazado» / «debe rechazarse» |
| P3 | ¿2 MB son 2.000.000 o 2.097.152 bytes? | «El tamaño máximo es 2 MB (inclusive).» |
| P4 | ¿Cómo sabe el sistema que es PDF: por el nombre, por el tipo o por el contenido? | «Solo se aceptan archivos PDF.» |
| P5 | ¿El rechazo pasa al elegir el archivo o al apretar «Subir CV»? | SIN FRAGMENTO |
| P6 (mía) | ¿Qué código tiene que devolver el servidor (`POST /api/upload`) cuando rechaza? | SIN FRAGMENTO (la spec no habla del servidor; lo vi en Network el 20/11/2026) |

«POR CONFIRMAR (P2)» quiere decir: la spec no lo aclara; la duda es la P2.

## Casos de prueba
| # | Qué pruebo | Archivo | Qué debería pasar | Frase de la spec | Técnica |
|---|---|---|---|---|---|
| 1 | Una imagen se rechaza | `.png` de 0,15 MB | Se rechaza. Mensaje: POR CONFIRMAR (P2) | REQ-U02 · «Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.» | Partición |
| 2 | Un texto se rechaza | `.txt` de 1 KB | Se rechaza. Mensaje: POR CONFIRMAR (P2) | REQ-U02 · «Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.» | Partición |
| 3 | Un PDF apenas más grande que 2 MB se rechaza | PDF de 2 MB + 1 byte (bytes: POR CONFIRMAR, P3) | Se rechaza. Mensaje: POR CONFIRMAR (P2) | REQ-U03 · «El tamaño máximo es 2 MB (inclusive).» | Valores límite |
| 4 | Un PDF de 2.5 MB se rechaza | PDF de 2.5 MB | Se rechaza. Mensaje: POR CONFIRMAR (P2) | REQ-U03 · «Un archivo de 2.5 MB debe rechazarse.» | Partición |
| 5 | Un PDF chico se acepta | PDF de 0,5 MB | Se acepta. Mensaje: POR CONFIRMAR (P1) | REQ-U01 · «El formulario permite subir un archivo como CV.» · REQ-U02 · «Solo se aceptan archivos PDF.» | Partición |
| 6 | Un PDF de 2 MB justo se acepta | PDF de exactamente 2 MB (bytes: POR CONFIRMAR, P3) | Se acepta. Mensaje: POR CONFIRMAR (P1) | REQ-U03 · «El tamaño máximo es 2 MB (inclusive).» | Valores límite |

- **Partición:** separar los archivos en grupos (PDF / no PDF / muy grande) y probar uno de cada grupo.
- **Valores límite:** probar justo en el borde de 2 MB: el caso 6 (justo 2 MB) y el caso 3 (apenas más).
- El caso 4 lo pruebo **a mano**; los otros 5 se automatizan (ver mi backlog, `docs/estrategia-automatizacion.md` §10.3).

## Lo que hoy no puedo comprobar
- **El texto de los mensajes** de éxito y de rechazo: la spec no lo dice (P1, P2).
- **El tamaño exacto del límite en bytes:** la spec no lo aclara (P3). Lo decido antes de escribir los tests.
- **Cómo reconoce el sistema un PDF:** la spec no lo dice (P4).
- **Qué código devuelve el servidor al rechazar:** la spec no habla del servidor (P6).
- **Que el CV quede guardado:** ninguna pantalla lo muestra (ver `docs/estrategia-automatizacion.md` §10.5).

## Revisión del juez
**Fecha:** 23/11/2026 · **Skill:** `revisar-con-rubrica`, en una conversación nueva, con la spec §9 como fuente.
**Nota:** 10 de 12 (de dónde sale 3 · cobertura 3 · claridad 2 · honestidad 2).

| # | Qué marcó el juez | Decisión | Por qué |
|---|---|---|---|
| H1 | Casos 1 a 4: no dicen el mensaje de rechazo | Rechazo | La spec no fija el mensaje. Copiar el que vi en pantalla sería sacar lo esperado del producto, no de la spec. Queda POR CONFIRMAR (P2). |
| H2 | Casos 5 y 6: no dicen el mensaje de éxito | Rechazo | Mismo motivo que H1. Queda POR CONFIRMAR (P1). |
| H3 | Caso 1: «.png o .jpg» deja elegir | Acepto | Ahora es un `.png` de 0,15 MB, el mismo que probé a mano. |
| H4 | Caso 2: el `.txt` no tiene tamaño exacto | Acepto | Ahora es un `.txt` de 1 KB. |
| H5 | Casos 3 y 6: no están decididos los bytes de 2 MB | Acepto | Decido P3 antes de escribir los tests (paso 5). Mientras tanto queda POR CONFIRMAR. |
| H6 | Las dudas no dicen de qué frase salen | Acepto | Agregué la columna «De qué frase sale». |
| H7 | Falta la lista de lo que no se puede comprobar | Acepto | Agregué «Lo que hoy no puedo comprobar». |
| F1 | Faltan otros tipos de archivo (.zip, .exe) | Rechazo | Partición: uno por grupo. La imagen y el texto ya representan «no es PDF»; otro caso no atraparía un bug distinto. |
| F2 | Falta un archivo `.pdf` que no es PDF de verdad | Rechazo | La spec no dice cómo se reconoce un PDF (P4). En §10.5 dejé escrito que mi suite no lo demuestra. |
| F3 | Falta probar subir varios archivos juntos | Rechazo | La spec dice «subir un archivo», no «solo uno». Sería inventar un requisito. |

**Resumen:** acepté 5 y rechacé 5, cada una con su razón.

## Caso 4 · probado a mano (01/12/2026)
- Archivo: PDF de prueba de 2.621.440 bytes (2,5 MB con las dos formas de contar), no es un CV real.
- Pasos: abrí /perfil, elegí el archivo, apreté «Subir CV» y miré Network.
- Resultado: la pantalla mostró «CV subido correctamente» y POST /api/upload respondió 200 OK.
- Esperado: REQ-U03 · «Un archivo de 2.5 MB debe rechazarse.»
- Conclusión: es otra evidencia de BUG-CV-02 (reports/bugs-cv.md).