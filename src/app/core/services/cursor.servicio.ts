import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CursorServicio {
  readonly posicionX = signal(0);
  readonly posicionY = signal(0);
  readonly estaHover = signal(false);

  private anilloX = 0;
  private anilloY = 0;
  readonly anilloXSignal = signal(0);
  readonly anilloYSignal = signal(0);

  inicializar(): void {
    document.addEventListener('mousemove', (e) => {
      this.posicionX.set(e.clientX);
      this.posicionY.set(e.clientY);
    });
    this.animarAnillo();
  }

  private animarAnillo(): void {
    const actualizar = () => {
      this.anilloX += (this.posicionX() - this.anilloX) * 0.12;
      this.anilloY += (this.posicionY() - this.anilloY) * 0.12;
      this.anilloXSignal.set(this.anilloX);
      this.anilloYSignal.set(this.anilloY);
      requestAnimationFrame(actualizar);
    };
    requestAnimationFrame(actualizar);
  }

  activarHover(): void  { this.estaHover.set(true); }
  desactivarHover(): void { this.estaHover.set(false); }
}
