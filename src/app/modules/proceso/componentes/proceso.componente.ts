import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProcesoRepositorio } from '../../../core/services/proceso.repositorio';

@Component({
  selector: 'app-proceso',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proceso.componente.html',
  styleUrls: ['./proceso.componente.scss'],
})
export class ProcesoComponente {
  readonly pasos = this.repositorio.obtenerPasos();
  constructor(private repositorio: ProcesoRepositorio) {}
}
