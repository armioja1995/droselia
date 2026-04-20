export interface PublicacionSocial {
  emoji: string;
  etiqueta: string;
  fondo: string;
  esPrincipal?: boolean;
  oscuro?: boolean;
  meGusta?: string;
  comentarios?: string;
  vistas?: string;
}

export interface PlataformaSocial {
  clave: 'facebook' | 'instagram' | 'tiktok';
  nombre: string;
  usuario: string;
  enlace: string;
  avatar: string;
  estiloAvatar: string;
  estiloBoton: string;
  textoBoton: string;
  idGrilla: string;
  publicaciones: PublicacionSocial[];
}
