import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LightboxServicio } from '../../services/lightbox.servicio';

@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lightbox.componente.html',
  styleUrls: ['./lightbox.componente.scss'],
})
export class LightboxComponente {
  constructor(public lightboxServicio: LightboxServicio) {}

  cerrarSiFondo(evento: MouseEvent): void {
    if (evento.target === evento.currentTarget) {
      this.lightboxServicio.cerrar();
    }
  }
}
