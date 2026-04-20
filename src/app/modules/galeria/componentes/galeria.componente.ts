import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GaleriaRepositorio } from '../../../core/services/galeria.repositorio';

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './galeria.componente.html',
  styleUrls: ['./galeria.componente.scss'],
})
export class GaleriaComponente {
  readonly elementos = this.repositorio.obtenerTodos();
  constructor(private repositorio: GaleriaRepositorio) {}
}
