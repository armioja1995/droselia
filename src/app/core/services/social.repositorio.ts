import { Injectable } from '@angular/core';
import { PlataformaSocial } from '../models/publicacion-social.modelo';

@Injectable({ providedIn: 'root' })
export class SocialRepositorio {
  obtenerPlataformas(): PlataformaSocial[] {
    return [
      {
        clave: 'facebook', nombre: 'D\'Rosselia', usuario: 'facebook.com/DRoselia6',
        enlace: 'https://www.facebook.com/DRoselia6', avatar: '📘',
        estiloAvatar: 'background:#1877F2', estiloBoton: 'background:#1877F2;color:white',
        textoBoton: '👍 Seguir en Facebook', idGrilla: 'grilla-facebook',
        publicaciones: [
          { emoji: '☕',  etiqueta: 'Tazas nuevas!',   fondo: 'linear-gradient(135deg,#FDE8DC,#F5C5A0)', esPrincipal: true, meGusta: '47',  comentarios: '12' },
          { emoji: '🌸',  etiqueta: 'Arreglo especial', fondo: 'linear-gradient(135deg,#F9D4F3,#E8A8E8)',                    meGusta: '89',  comentarios: '23' },
          { emoji: '🎓',  etiqueta: 'Recordatorios',    fondo: 'linear-gradient(135deg,#D4EDF3,#A0CCD8)',                    meGusta: '34',  comentarios: '8' },
          { emoji: '👑',  etiqueta: '15 años',          fondo: 'linear-gradient(135deg,#EBD4F3,#C8A0E8)',                    meGusta: '115', comentarios: '31' },
          { emoji: '💎',  etiqueta: 'Acrílico',         fondo: 'linear-gradient(135deg,#EBF5FB,#B8D8ED)',                    meGusta: '56',  comentarios: '14' },
          { emoji: '🎂',  etiqueta: 'Cumpleaños',       fondo: 'linear-gradient(135deg,#FDE8DC,#F7C4A8)',                    meGusta: '78',  comentarios: '19' },
          { emoji: '🏷️', etiqueta: 'Lanyards',         fondo: 'linear-gradient(135deg,#D4F3E9,#A0E4CC)',                    meGusta: '42',  comentarios: '9' },
          { emoji: '🖱️', etiqueta: 'Pad mouse',        fondo: 'linear-gradient(135deg,#E8D4F3,#C8A0E8)',                    meGusta: '33',  comentarios: '6' },
          { emoji: '🌿',  etiqueta: 'En madera',        fondo: 'linear-gradient(135deg,#F5EDE0,#E0C8A0)',                    meGusta: '61',  comentarios: '17' },
        ],
      },
      {
        clave: 'instagram', nombre: 'droseliaof', usuario: 'instagram.com/droseliaof',
        enlace: 'https://www.instagram.com/droseliaof/', avatar: '📸',
        estiloAvatar: 'background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)',
        estiloBoton: 'background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);color:white',
        textoBoton: 'Seguir en Instagram', idGrilla: 'grilla-instagram',
        publicaciones: [
          { emoji: '💐',  etiqueta: 'Bouquet',      fondo: 'linear-gradient(135deg,#F3D4D4,#E8A0A0)', esPrincipal: true, meGusta: '203', comentarios: '41' },
          { emoji: '☕',  etiqueta: 'Taza amor',    fondo: 'linear-gradient(135deg,#FDE8DC,#F5C5A0)',                    meGusta: '178', comentarios: '35' },
          { emoji: '👕',  etiqueta: 'Polo custom',  fondo: 'linear-gradient(135deg,#E8F0FD,#B8CFF5)',                    meGusta: '145', comentarios: '28' },
          { emoji: '🎀',  etiqueta: 'Set regalo',   fondo: 'linear-gradient(135deg,#F9E0F0,#F0B8E0)',                    meGusta: '234', comentarios: '52' },
          { emoji: '💎',  etiqueta: 'Acrílico glam',fondo: 'linear-gradient(135deg,#EBF5FB,#B8D8ED)',                    meGusta: '167', comentarios: '39' },
          { emoji: '🌸',  etiqueta: 'Floral spring', fondo: 'linear-gradient(135deg,#F9D4F3,#E8A8E8)',                   meGusta: '289', comentarios: '64' },
          { emoji: '🛏️', etiqueta: 'Almohada',      fondo: 'linear-gradient(135deg,#D4EDF3,#A0CCD8)',                    meGusta: '122', comentarios: '27' },
          { emoji: '🗝️', etiqueta: 'Llaveros',      fondo: 'linear-gradient(135deg,#F3F3D4,#E0E0A0)',                    meGusta: '98',  comentarios: '18' },
          { emoji: '🧢',  etiqueta: 'Gorro custom',  fondo: 'linear-gradient(135deg,#EBD4F3,#C8A0E8)',                    meGusta: '156', comentarios: '33' },
        ],
      },
      {
        clave: 'tiktok', nombre: '@droseliaof', usuario: 'tiktok.com/@droseliaof',
        enlace: 'https://www.tiktok.com/@droseliaof', avatar: '🎵',
        estiloAvatar: 'background:#010101', estiloBoton: 'background:#FE2C55;color:white',
        textoBoton: 'Seguir en TikTok', idGrilla: 'grilla-tiktok',
        publicaciones: [
          { emoji: '✨',  etiqueta: 'Proceso sublimado', fondo: 'linear-gradient(135deg,#1A1A2E,#16213E)', esPrincipal: true, oscuro: true, vistas: '5.2K', meGusta: '430' },
          { emoji: '🌸',  etiqueta: 'Arreglo floral',    fondo: 'linear-gradient(135deg,#2E1A2E,#3E162E)', oscuro: true, vistas: '3.8K', meGusta: '312' },
          { emoji: '☕',  etiqueta: 'Tazas pack',        fondo: 'linear-gradient(135deg,#2E1A0E,#3E260E)', oscuro: true, vistas: '7.1K', meGusta: '589' },
          { emoji: '💐',  etiqueta: 'Bouquet proceso',   fondo: 'linear-gradient(135deg,#1A2E1A,#162E26)', oscuro: true, vistas: '4.5K', meGusta: '378' },
          { emoji: '🎓',  etiqueta: 'Recordatorio',      fondo: 'linear-gradient(135deg,#1A1A2E,#0E1A3E)', oscuro: true, vistas: '2.9K', meGusta: '234' },
          { emoji: '💎',  etiqueta: 'Acrílico cut',      fondo: 'linear-gradient(135deg,#2E2E1A,#3E3E0E)', oscuro: true, vistas: '6.3K', meGusta: '512' },
          { emoji: '👕',  etiqueta: 'Polo design',       fondo: 'linear-gradient(135deg,#1A2E2E,#0E3E3E)', oscuro: true, vistas: '4.1K', meGusta: '345' },
          { emoji: '🎂',  etiqueta: 'Detalle bday',      fondo: 'linear-gradient(135deg,#2E1A1A,#3E0E0E)', oscuro: true, vistas: '8.7K', meGusta: '713' },
          { emoji: '🏷️', etiqueta: 'Lanyard reveal',    fondo: 'linear-gradient(135deg,#1A2A1A,#0E3A1A)', oscuro: true, vistas: '3.2K', meGusta: '267' },
        ],
      },
    ];
  }
}
