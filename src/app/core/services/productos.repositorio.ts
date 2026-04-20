import { Injectable } from '@angular/core';
import { CategoriaFiltro, CategoriaProducto, Producto } from '../models/producto.modelo';

@Injectable({ providedIn: 'root' })
export class ProductosRepositorio {

  obtenerCategorias(): CategoriaFiltro[] {
    return [
      { clave: 'todos',      etiqueta: 'Todos' },
      { clave: 'sublimados', etiqueta: 'Sublimados' },
      { clave: 'textil',     etiqueta: 'Textil' },
      { clave: 'accesorios', etiqueta: 'Accesorios' },
      { clave: 'florales',   etiqueta: 'Florales' },
      { clave: 'materiales', etiqueta: 'Acrílico & Madera' },
    ];
  }

  obtenerTodos(): Producto[] {
    return [
      { nombre: 'Tazas Personalizadas',   descripcion: 'Con foto, frase o diseño. Sublimado de alta calidad, colores duraderos.',                    emoji: '☕',  categoria: 'sublimados', esDestacado: true, fondo: 'linear-gradient(135deg,#FDE8DC,#FBF0E8)', insignia: 'Sublimado' },
      { nombre: 'Polos Sublimados',        descripcion: 'Diseño full o parcial, para grupos, empresas o regalos.',                                     emoji: '👕',  categoria: 'textil',     insignia: 'Textil' },
      { nombre: 'Gorros Personalizados',   descripcion: 'Bordados o sublimados con tu diseño exclusivo.',                                              emoji: '🧢',  categoria: 'textil',     insignia: 'Textil' },
      { nombre: 'Pad Mouse Foto',          descripcion: 'Antideslizante, sublimado full color con cualquier imagen.',                                  emoji: '🖱️', categoria: 'sublimados', insignia: 'Sublimado' },
      { nombre: 'Tomatodos',              descripcion: 'Botellas sublimadas full color, reutilizables y ecológicas.',                                  emoji: '🍶',  categoria: 'sublimados', insignia: 'Sublimado' },
      { nombre: 'Almohadas',              descripcion: 'Con tu foto favorita o diseño especial, suave y duradera.',                                    emoji: '🛏️', categoria: 'sublimados', insignia: 'Sublimado' },
      { nombre: 'Lanyards',               descripcion: 'Corporativos o personales, con tu logo y colores de marca.',                                  emoji: '🏷️', categoria: 'accesorios', fondo: 'linear-gradient(135deg,#D4F3E9,#EBF9F4)', insignia: 'Accesorio', tipoInsignia: 'verde' },
      { nombre: 'Llaveros',               descripcion: 'En acrílico, metal o madera con diseño personalizado.',                                       emoji: '🗝️', categoria: 'accesorios', fondo: 'linear-gradient(135deg,#D4F3E9,#EBF9F4)', insignia: 'Accesorio', tipoInsignia: 'verde' },
      { nombre: 'Arreglos Florales',      descripcion: 'Composiciones únicas para celebraciones, cumpleaños y más.',                                  emoji: '💐',  categoria: 'florales',   fondo: 'linear-gradient(135deg,#FDE8DC,#FBF0E8)', insignia: 'Floral' },
      { nombre: 'En Acrílico',            descripcion: 'Grabado láser o impresión UV. Brillante y duradero.',                                         emoji: '💎',  categoria: 'materiales', fondo: 'linear-gradient(135deg,#E8F4FD,#D0E9F7)', insignia: 'Material Premium', tipoInsignia: 'verde' },
      { nombre: 'En MDF',                 descripcion: 'Corte y grabado de precisión. Ideal para recordatorios decorativos.',                         emoji: '📦',  categoria: 'materiales', fondo: 'linear-gradient(135deg,#F5EDE0,#EDD9C0)', insignia: 'Material' },
      { nombre: 'En Madera',              descripcion: 'Grabado artesanal en madera natural. Calidad y calidez únicos.',                              emoji: '🌿',  categoria: 'materiales', fondo: 'linear-gradient(135deg,#EDE0D0,#D4BE9E)', insignia: 'Material' },
    ];
  }

  filtrarPorCategoria(categoria: CategoriaProducto): Producto[] {
    const todos = this.obtenerTodos();
    if (categoria === 'todos') return todos;
    return todos.filter(p => p.categoria === categoria);
  }
}
