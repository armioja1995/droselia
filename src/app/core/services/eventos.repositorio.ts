import { Injectable } from '@angular/core';
import { Evento } from '../models/evento.modelo';

@Injectable({ providedIn: 'root' })
export class EventosRepositorio {
  obtenerTodos(): Evento[] {
    return [
      { nombre: 'Misas',            descripcion: 'Recordatorios y detalles únicos para celebrar la fe y espiritualidad. Personalizados con imágenes religiosas y mensajes especiales.',                                          emoji: '⛪', fondoGradiente: 'linear-gradient(135deg,#2C1A0E,#5C3D28)', descripcionCorta: 'Recordatorios religiosos únicos y personalizados',             mensajeWhatsApp: 'Hola D\'Rosselia! Necesito detalles para: Misas. ¿Pueden ayudarme?' },
      { nombre: 'Bautizos',         descripcion: 'Detalles únicos para el primer gran sacramento. Llaveros, tarjetas, cajas y más personalizados para recordar este día tan especial.',                                         emoji: '💧', fondoGradiente: 'linear-gradient(135deg,#1A2C4E,#2A4A7F)', descripcionCorta: 'El primer sacramento merece el mejor detalle',                 mensajeWhatsApp: 'Hola D\'Rosselia! Necesito detalles para: Bautizos. ¿Pueden ayudarme?' },
      { nombre: 'Promociones',      descripcion: 'Celebra el logro académico con recordatorios y detalles personalizados únicos. Tazas, polos, llaveros y más con el año y nombre del graduado.',                              emoji: '🎓', fondoGradiente: 'linear-gradient(135deg,#1A3A2C,#2A6044)', descripcionCorta: 'Recuerdos únicos para graduaciones y promociones',              mensajeWhatsApp: 'Hola D\'Rosselia! Necesito detalles para: Promociones. ¿Pueden ayudarme?' },
      { nombre: '15 Años',          descripcion: 'La celebración más especial merece los mejores detalles. Arreglos florales, recordatorios personalizados, cajas y todo para hacer el día perfecto.',                         emoji: '👑', fondoGradiente: 'linear-gradient(135deg,#3A1A2C,#6A2A4E)', descripcionCorta: 'La celebración más especial con los mejores detalles',           mensajeWhatsApp: 'Hola D\'Rosselia! Necesito detalles para: 15 Años. ¿Pueden ayudarme?' },
      { nombre: 'Cumpleaños',       descripcion: 'Sorprende a quien más quieres con un regalo completamente personalizado. Tazas, almohadas, arreglos florales y mucho más elaborados con amor.',                             emoji: '🎂', fondoGradiente: 'linear-gradient(135deg,#3A2A0E,#6A4E1A)', descripcionCorta: 'Detalles únicos para sorprender a quien más quieres',           mensajeWhatsApp: 'Hola D\'Rosselia! Necesito detalles para: Cumpleaños. ¿Pueden ayudarme?' },
      { nombre: 'Arreglos Florales',descripcion: 'Composiciones florales elaboradas con mucho amor para cualquier evento especial. Personalizamos colores y estilos según tu ocasión.',                                        emoji: '🌸', fondoGradiente: 'linear-gradient(135deg,#2C1A2A,#5C3A55)', descripcionCorta: 'Composiciones únicas elaboradas con amor',                     mensajeWhatsApp: 'Hola D\'Rosselia! Necesito detalles para: Arreglos Florales. ¿Pueden ayudarme?' },
    ];
  }
}
