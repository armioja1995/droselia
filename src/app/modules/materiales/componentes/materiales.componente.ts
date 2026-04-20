import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialesRepositorio } from '../../../core/services/materiales.repositorio';

@Component({
  selector: 'app-materiales',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './materiales.componente.html',
  styleUrls: ['./materiales.componente.scss'],
})
export class MaterialesComponente {
  readonly materiales = this.repositorio.obtenerTodos();
  constructor(private repositorio: MaterialesRepositorio) {}
}
