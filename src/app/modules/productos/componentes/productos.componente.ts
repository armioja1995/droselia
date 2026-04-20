import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosServicio } from '../servicios/productos.servicio';
import { ProductosRepositorio } from '../../../core/services/productos.repositorio';
import { LightboxServicio } from '../../../core/services/lightbox.servicio';
import { Producto } from '../../../core/models/producto.modelo';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.componente.html',
  styleUrls: ['./productos.componente.scss'],
})
export class ProductosComponente {
  readonly categorias = this.repositorio.obtenerCategorias();

  constructor(
    public productosServicio: ProductosServicio,
    private repositorio: ProductosRepositorio,
    private lightboxServicio: LightboxServicio,
  ) {}

  abrirDetalle(producto: Producto): void {
    this.lightboxServicio.abrir({
      emoji: producto.emoji,
      titulo: producto.nombre,
      descripcion: producto.descripcion,
      mensaje: `Hola D'Rosselia! Me interesa: ${producto.nombre}. ¿Pueden darme más información?`,
    });
  }
}
