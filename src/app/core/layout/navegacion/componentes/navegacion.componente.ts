import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DesplazamientoServicio } from '../../../services/desplazamiento.servicio';
import { NavegacionServicio } from '../servicios/navegacion.servicio';

@Component({
  selector: 'app-navegacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navegacion.componente.html',
  styleUrls: ['./navegacion.componente.scss'],
})
export class NavegacionComponente {
  readonly menuAbierto = signal(false);

  constructor(
    public desplazamientoServicio: DesplazamientoServicio,
    public navegacionServicio: NavegacionServicio,
  ) {}

  irA(ancla: string): void {
    this.desplazamientoServicio.irA(ancla);
    this.menuAbierto.set(false);
  }

  alternarMenu(): void {
    this.menuAbierto.update(v => !v);
  }
}
