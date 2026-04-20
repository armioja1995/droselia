import { Component } from '@angular/core';

@Component({
  selector: 'app-pie-pagina',
  standalone: true,
  templateUrl: './pie-pagina.componente.html',
  styleUrls: ['./pie-pagina.componente.scss'],
})
export class PiePaginaComponente {
  readonly anio = new Date().getFullYear();
}
