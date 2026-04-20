import { Injectable } from '@angular/core';
import { Material } from '../models/material.modelo';

@Injectable({ providedIn: 'root' })
export class MaterialesRepositorio {
  obtenerTodos(): Material[] {
    return [
      { titulo: 'Acrílico', emoji: '💎', estilo: 'naranja', descripcion: 'Piezas elegantes y modernas con acabado brillante de alta calidad. Perfecto para recordatorios y detalles decorativos.', items: ['Llaveros en acrílico', 'Portaretratos', 'Recordatorios grabados', 'Figuras decorativas'] },
      { titulo: 'MDF',      emoji: '📦', estilo: 'oscuro',  descripcion: 'Versátil y resistente, ideal para detalles decorativos con grabado y corte de precisión. Amplia variedad de posibilidades.', items: ['Cajas decorativas', 'Marcos personalizados', 'Letreros y nombres', 'Souvenirs'] },
      { titulo: 'Madera',   emoji: '🌿', estilo: 'verde',   descripcion: 'Calidez natural con grabados artesanales personalizados. Cada pieza tiene su propia textura y personalidad única.', items: ['Grabado artesanal', 'Portafotografías', 'Detalles rústicos', 'Piezas decorativas'] },
    ];
  }
}
