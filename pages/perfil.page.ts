// Page object de la página de perfil (Subida de CV) · proyecto final.
//
// Creado con generar-pom desde evidence/perfil-form.html, siguiendo pages/registro.page.ts.
// Evidencia: reports/pom-agent-report-cv.md.
//
// Las aserciones no viven acá: viven en tests/e2e/cv.spec.ts. La preparación (crear el POM
// y llamar a goto) la hace la fixture perfilPage de tests/fixtures.ts.

import { type Locator, type Page } from '@playwright/test';

export class PerfilPage {
    readonly page: Page;
    readonly archivo: Locator;
    readonly botonSubirCv: Locator;

    constructor(page: Page) {
        this.page = page;
        this.archivo = page.getByLabel('Archivo (PDF, máx 2 MB)');
        this.botonSubirCv = page.getByRole('button', { name: 'Subir CV' });
    }

    async goto() {
        await this.page.goto('/perfil');
    }

    async subirCv(nombre: string, mimeType: string, buffer: Buffer) {
        await this.archivo.setInputFiles({
            name: nombre,
            mimeType,
            buffer,
        });
        await this.botonSubirCv.click();
    }
}
