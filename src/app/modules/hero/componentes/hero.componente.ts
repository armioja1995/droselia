import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TarjetaBento {
  etiqueta: string;
  emoji: string;
  estilo: string;
  clase: string;
  etiquetaInsignia?: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.componente.html',
  styleUrls: ['./hero.componente.scss'],
})
export class HeroComponente {
  readonly mosaicoBg = ['☕','🎁','💐','🏷️','👕','🎂','💎','🌸','🖱️','🍶','🛏️','🗝️','⛪','🎓','👑','📦','🌿','💌','🎀','🎊','💝','🧢','✨','🎈'];

  readonly estadisticas = [
    { numero: '+3',   etiqueta: 'Años de experiencia' },
    { numero: '100%', etiqueta: 'Personalizado' },
    { numero: '❤️',   etiqueta: 'Elaborado con amor' },
  ];

  readonly tarjetasBento: TarjetaBento[] = [
    { etiqueta: 'Regalos sublimados únicos', emoji: '🎁', estilo: 'background:linear-gradient(135deg,rgba(245,133,74,.2),rgba(78,203,160,.15))', clase: 'bento-grande', etiquetaInsignia: 'Personalizado' },
    { etiqueta: 'Tazas & Pad Mouse',        emoji: '☕🖱️', estilo: 'background:rgba(245,133,74,.1)',  clase: 'bento-mediano' },
    { etiqueta: 'Arreglos florales',         emoji: '🌸💐', estilo: 'background:rgba(78,203,160,.1)',  clase: 'bento-mediano' },
    { etiqueta: 'En acrílico',              emoji: '💎',   estilo: 'background:rgba(245,133,74,.08)', clase: 'bento-pequeño' },
    { etiqueta: 'En madera',               emoji: '🪵',   estilo: 'background:rgba(255,255,255,.04)',clase: 'bento-pequeño' },
  ];
}
