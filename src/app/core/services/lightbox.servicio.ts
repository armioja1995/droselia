import { Injectable, signal } from '@angular/core';

export interface DatosLightbox {
  emoji: string;
  titulo: string;
  descripcion: string;
  enlaceWhatsApp: string;
}

@Injectable({ providedIn: 'root' })
export class LightboxServicio {
  readonly visible = signal(false);
  readonly datos = signal<DatosLightbox>({
    emoji: '🎁',
    titulo: 'Producto',
    descripcion: '',
    enlaceWhatsApp: 'https://wa.me/51951687514',
  });

  private readonly numeroWhatsApp = '51951687514';

  abrir(datos: Omit<DatosLightbox, 'enlaceWhatsApp'> & { mensaje: string }): void {
    const mensajeCodificado = encodeURIComponent(datos.mensaje);
    this.datos.set({
      emoji: datos.emoji,
      titulo: datos.titulo,
      descripcion: datos.descripcion,
      enlaceWhatsApp: `https://wa.me/${this.numeroWhatsApp}?text=${mensajeCodificado}`,
    });
    this.visible.set(true);
  }

  cerrar(): void {
    this.visible.set(false);
  }
}
