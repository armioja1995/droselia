import { Injectable } from '@angular/core';

export interface EnlaceNav {
  etiqueta: string;
  ancla: string;
}

@Injectable({ providedIn: 'root' })
export class NavegacionServicio {
  readonly enlaces: EnlaceNav[] = [
    { etiqueta: 'Productos', ancla: 'showcase' },
    { etiqueta: 'Galería',   ancla: 'galeria' },
    { etiqueta: 'Eventos',   ancla: 'eventos' },
    { etiqueta: 'Redes',     ancla: 'social' },
    { etiqueta: 'Contacto',  ancla: 'contacto' },
  ];
}
