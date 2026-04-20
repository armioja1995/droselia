import { Injectable } from '@angular/core';
import { ElementoGaleria } from '../models/elemento-galeria.modelo';

@Injectable({ providedIn: 'root' })
export class GaleriaRepositorio {
  obtenerTodos(): ElementoGaleria[] {
    return [
      { emoji: '☕',  etiqueta: 'Taza personalizada',      altura: 220, fondo: 'linear-gradient(135deg,#FDE8DC,#F5C5A0)' },
      { emoji: '🌸',  etiqueta: 'Arreglo floral',          altura: 300, fondo: 'linear-gradient(135deg,#F9E0F0,#F0B8E0)' },
      { emoji: '🏷️', etiqueta: 'Lanyards',                altura: 180, fondo: 'linear-gradient(135deg,#D4F3E9,#A0E4CC)' },
      { emoji: '👕',  etiqueta: 'Polo sublimado',          altura: 260, fondo: 'linear-gradient(135deg,#E8F0FD,#B8CFF5)' },
      { emoji: '💎',  etiqueta: 'En acrílico',             altura: 200, fondo: 'linear-gradient(135deg,#EBF5FB,#B8D8ED)' },
      { emoji: '🎂',  etiqueta: 'Detalle cumpleaños',      altura: 320, fondo: 'linear-gradient(135deg,#FDE8DC,#F7C4A8)' },
      { emoji: '🗝️', etiqueta: 'Llavero personalizado',   altura: 180, fondo: 'linear-gradient(135deg,#F3F3D4,#E0E0A0)' },
      { emoji: '🛏️', etiqueta: 'Almohada foto',           altura: 240, fondo: 'linear-gradient(135deg,#F9D4F3,#E8A8E8)' },
      { emoji: '🪵',  etiqueta: 'En madera',               altura: 200, fondo: 'linear-gradient(135deg,#F5EDE0,#E0C8A0)' },
      { emoji: '🎓',  etiqueta: 'Recordatorio promoción',  altura: 280, fondo: 'linear-gradient(135deg,#D4EDF3,#A0CCD8)' },
      { emoji: '🖱️', etiqueta: 'Pad mouse',               altura: 190, fondo: 'linear-gradient(135deg,#E8D4F3,#C8A0E8)' },
      { emoji: '💐',  etiqueta: 'Bouquet especial',        altura: 250, fondo: 'linear-gradient(135deg,#F3D4D4,#E8A0A0)' },
    ];
  }
}
