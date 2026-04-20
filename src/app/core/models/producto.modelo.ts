export interface Producto {
  nombre: string;
  descripcion: string;
  emoji: string;
  categoria: CategoriaProducto;
  esDestacado?: boolean;
  fondo?: string;
  insignia: string;
  tipoInsignia?: 'naranja' | 'verde';
}

export type CategoriaProducto =
  | 'todos'
  | 'sublimados'
  | 'textil'
  | 'accesorios'
  | 'florales'
  | 'materiales';

export interface CategoriaFiltro {
  clave: CategoriaProducto;
  etiqueta: string;
}
