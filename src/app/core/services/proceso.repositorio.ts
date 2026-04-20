import { Injectable } from '@angular/core';
import { PasoProceso } from '../models/paso-proceso.modelo';

@Injectable({ providedIn: 'root' })
export class ProcesoRepositorio {
  obtenerPasos(): PasoProceso[] {
    return [
      { numero: 1, titulo: 'Escríbenos',      descripcion: 'Contáctanos por WhatsApp o redes sociales y cuéntanos qué detalle necesitas.' },
      { numero: 2, titulo: 'Diseñamos juntos',descripcion: 'Te enviamos el diseño personalizado para tu aprobación previa sin costo adicional.' },
      { numero: 3, titulo: 'Producimos',      descripcion: 'Una vez aprobado el diseño, elaboramos tu pedido con mucho amor y dedicación.', esVerde: true },
      { numero: 4, titulo: '¡Lo recibes!',    descripcion: 'Coordinamos la entrega o envío para que tu detalle llegue perfecto a tiempo.', esVerde: true },
    ];
  }
}
