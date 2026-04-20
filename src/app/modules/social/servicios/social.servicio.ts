import { Injectable, signal } from '@angular/core';

export type ClavePlataforma = 'facebook' | 'instagram' | 'tiktok' | null;

@Injectable({ providedIn: 'root' })
export class SocialServicio {
  readonly plataformaActiva = signal<ClavePlataforma>(null);

  alternarPlataforma(clave: ClavePlataforma): void {
    const estaAbierta = this.plataformaActiva() === clave;
    this.plataformaActiva.set(estaAbierta ? null : clave);
  }

  estaActiva(clave: ClavePlataforma): boolean {
    return this.plataformaActiva() === clave;
  }
}
