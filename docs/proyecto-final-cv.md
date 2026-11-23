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
| prueba de cv en texto.txt (22/11/2026) | rechazar (REQ-U02) | 200 OK, "CV subido correctamente" | No |

- El selector de archivos me dejó elegir una imagen (no filtra por PDF).
- Candidato a bug contra REQ-U02: el producto acepta una imagen. Pendiente de confirmar con un test.
- Candidato a bug contra REQ-U03: el producto acepta un PDF de 2.274.274 bytes. Supera los 2 MB. Pendiente de confirmar con un test.
- 22/11/2026: probé un .txt y también lo aceptó. Confirma lo que la skill había supuesto para U3.

### Preguntas abiertas
- La spec no dice qué código debe devolver un rechazo (¿400? ¿415?). Lo decido en los casos de prueba.

## Paso 2 · Nombrar el riesgo

Fecha: 22/11/2026
Dónde quedó oficialmente: `docs/estrategia-automatizacion.md` → §10.1

Si el sistema acepta cualquier archivo y además confirma «CV subido correctamente», una estudiante que se equivocó de archivo cree que su CV quedó cargado y puede perder una oportunidad sin saber por qué. Para la academia, aceptar archivos que no son PDF o que superan los 2 MB abre la puerta a archivos con virus y a archivos pesados que ocupan espacio, y pone en riesgo la confianza de quienes reciben esos CV.


## Paso 3 · Decidir qué automatizo

Fecha: 22/11/2026
Dónde quedó oficialmente: `docs/estrategia-automatizacion.md` → §10.2

### 3a · Candidatos

| # | Candidato | Fuente |
|---|---|---|
| U1 | Un PDF válido de menos de 2 MB se acepta | REQ-U01 · REQ-U02 |
| U2 | Una imagen (.png o .jpg) se rechaza | REQ-U02 |
| U3 | Un archivo de texto (.txt) se rechaza | REQ-U02 |
| U4 | Un PDF de exactamente 2 MB se acepta | REQ-U03 («inclusive») |
| U5 | Un PDF apenas por encima de 2 MB se rechaza | REQ-U03 |
| U6 | Un PDF de 2.5 MB se rechaza | REQ-U03 |

**Ideas sin fuente** (la spec no las cubre; no se puntúan):
- Enviar sin archivo: hoy responde 500. Observado el 20/11/2026.
- El selector de archivos no filtra por PDF. Observado el 20/11/2026.


### 3c · Lo que propuso la skill (22/11/2026)
- Puntuó U1 a U6: Frec 3, Estab SIN CONTEXTO, Mant 3. Riesgo 3, salvo U4 con 2.
- Dijo que U2, U3, U5 y U6 «no son verificables hoy» porque hoy van a fallar.

### 3d · Lo que decidí yo
- Automatizo U1, U2, U3, U4 y U5. U6 lo pruebo a mano (redundante con U5).
- Cambié el Riesgo de U4 de 2 a 3 (misma consecuencia que U1).
- No acepté el «no verificable»: que fallen es el hallazgo (regla 2).
- Probé el .txt a mano para no quedarme con una suposición de la skill.
- Respaldo: Clase 7, las tres preguntas (¿para qué? ¿cuándo? ¿qué bug atraparía que no atrape otro?).
Dónde quedó oficialmente: `docs/estrategia-automatizacion.md` → §10.3


## Pieza 1 · Alcance y qué no demuestra

Fecha: 23/11/2026
Dónde quedó oficialmente: `docs/estrategia-automatizacion.md` → §10.4 y §10.5

- Entra: zona CV, partición y valores límite, U1 a U5 automatizados, API + E2E + integrado, los rojos con `test.fail()`.
- No entra: U6 automático (redundante, va a mano), ideas sin fuente, otras zonas, accesibilidad (pendiente, opcional).
- No demuestra: que el CV se guarde, que distinga un PDF real, protección contra virus, otros navegadores, estabilidad en el tiempo.
- Recordatorio: al terminar los tests, actualizar §10.4 a lo que realmente quedó.
