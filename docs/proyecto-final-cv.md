# Proyecto final · Subida de CV (/perfil)

## Fuente: sección 9 de la especificación

- REQ-U01: El formulario permite subir un archivo como CV.
- REQ-U02: Solo se aceptan archivos PDF. Cualquier otro tipo (imagen, texto, etc.) debe ser rechazado.
- REQ-U03: El tamaño máximo es 2 MB (inclusive). Un archivo de 2.5 MB debe rechazarse.

## Paso 1 · Entender el producto

Fecha: 20/11/2026

### Lo que observé en la pantalla
- ¿Pide iniciar sesión?: NO
- Mensaje cuando subo un PDF: "CV subido correctamente"
- Mensaje cuando no hay conexión: " Error de conexión con el servidor" (pasó porque se cortó mi internet; la spec no menciona este caso)

### Lo que observé en Network
- Método y dirección: POST https://playground.calidadsinhumo.com/api/upload
- Nombre del campo que lleva el archivo (Payload): "file" (se envía como Form data / multipart)
- Respuesta del servidor (Response): 200 OK, con message, filename, type y sizeBytes

### Pruebas que hice
| Archivo | ¿Qué dice la spec? | ¿Qué pasó? | ¿Coincide? |
|---|---|---|---|
| mi CV en PDF | aceptar | 200, "CV subido correctamente"| Sí |
|  una imagen .png (0,15 MB) | rechazar (REQ-U02) | 200 OK, "CV subido correctamente", type "image/png" | No |
| PDF de 2,17 MB (Cómo se arma una skill.pdf, 2.274.274 bytes) | rechazar (REQ-U03) | 200 OK, "CV subido correctamente", sizeBytes 2274274 | No |

- El selector de archivos me dejó elegir una imagen (no filtra por PDF).
- Candidato a bug contra REQ-U02: el producto acepta una imagen. Pendiente de confirmar con un test.
- Candidato a bug contra REQ-U03: el producto acepta un PDF de 2.274.274 bytes. Supera los 2 MB. Pendiente de confirmar con un test.

### Preguntas abiertas
- La spec no dice qué código debe devolver un rechazo (¿400? ¿415?). Lo decido en los casos de prueba.

## Paso 2 · Nombrar el riesgo

Fecha: 22/11/2026
Dónde quedó oficialmente: `docs/estrategia-automatizacion.md` → §10.1

Si el sistema acepta cualquier archivo y además confirma «CV subido correctamente», una estudiante que se equivocó de archivo cree que su CV quedó cargado y puede perder una oportunidad sin saber por qué. Para la academia, aceptar archivos que no son PDF o que superan los 2 MB abre la puerta a archivos con virus y a archivos pesados que ocupan espacio, y pone en riesgo la confianza de quienes reciben esos CV.