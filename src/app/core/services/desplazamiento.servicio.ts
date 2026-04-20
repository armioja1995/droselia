import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DesplazamientoServicio {
  readonly estaDesplazado = signal(false);

  inicializar(): void {
    window.addEventListener('scroll', () => {
      this.estaDesplazado.set(window.scrollY > 60);
    });
  }

  irA(idSeccion: string): void {
    const elemento = document.getElementById(idSeccion);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
