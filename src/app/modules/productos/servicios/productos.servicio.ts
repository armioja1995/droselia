import { Injectable, signal } from '@angular/core';
import { CategoriaProducto, Producto } from '../../../core/models/producto.modelo';
import { ProductosRepositorio } from '../../../core/services/productos.repositorio';

@Injectable({ providedIn: 'root' })
export class ProductosServicio {
  readonly categoriaActiva = signal<CategoriaProducto>('todos');
  readonly productos = signal<Producto[]>([]);

  constructor(private repositorio: ProductosRepositorio) {
    this.productos.set(this.repositorio.obtenerTodos());
  }

  seleccionarCategoria(categoria: CategoriaProducto): void {
    this.categoriaActiva.set(categoria);
  }

  estaVisible(producto: Producto): boolean {
    const cat = this.categoriaActiva();
    return cat === 'todos' || producto.categoria === cat;
  }
}
