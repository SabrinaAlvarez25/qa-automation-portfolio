// POST /api/upload · docs/contrato-api.md §0 y §3-ter.
// Como AuthService, CursosService y EstudiantesService: habla con la API y devuelve la respuesta. Ningún expect.

import { type APIRequestContext } from '@playwright/test';

export class CvService {
    readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async subir(nombre: string, mimeType: string, buffer: Buffer) {
        return this.request.post('/api/upload', {
            multipart: {
                file: {
                    name: nombre,
                    mimeType,
                    buffer,
                },
            },
        });
    }
}
