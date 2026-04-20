import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventosRepositorio } from '../../../core/services/eventos.repositorio';
import { LightboxServicio } from '../../../core/services/lightbox.servicio';
import { Evento } from '../../../core/models/evento.modelo';

@Component({
  selector: 'app-eventos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eventos.componente.html',
  styleUrls: ['./eventos.componente.scss'],
})
export class EventosComponente {
  readonly eventos = this.repositorio.obtenerTodos();

  constructor(
    private repositorio: EventosRepositorio,
    private lightboxServicio: LightboxServicio,
  ) {}

  abrirDetalle(evento: Evento): void {
    this.lightboxServicio.abrir({
      emoji: evento.emoji,
      titulo: evento.nombre,
      descripcion: evento.descripcion,
      mensaje: evento.mensajeWhatsApp,
    });
  }
}
