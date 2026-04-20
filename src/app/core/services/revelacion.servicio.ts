import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RevelacionServicio {
  inicializar(): void {
    const elementos = document.querySelectorAll('.revelar');
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    elementos.forEach((el) => observador.observe(el));
  }
}
