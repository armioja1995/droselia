import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SocialRepositorio } from '../../../core/services/social.repositorio';
import { SocialServicio } from '../servicios/social.servicio';
import { PlataformaSocial } from '../../../core/models/publicacion-social.modelo';

@Component({
  selector: 'app-social',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './social.componente.html',
  styleUrls: ['./social.componente.scss'],
})
export class SocialComponente {
  readonly plataformas = this.repositorio.obtenerPlataformas();

  constructor(
    private repositorio: SocialRepositorio,
    public socialServicio: SocialServicio,
  ) {}

  obtenerPlataformaActiva(): PlataformaSocial | undefined {
    const clave = this.socialServicio.plataformaActiva();
    return this.plataformas.find(p => p.clave === clave);
  }

  abrirEnlace(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
