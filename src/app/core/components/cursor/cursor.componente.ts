import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursorServicio } from '../../services/cursor.servicio';

@Component({
  selector: 'app-cursor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cursor.componente.html',
  styleUrls: ['./cursor.componente.scss'],
})
export class CursorComponente implements OnInit {
  constructor(public cursorServicio: CursorServicio) {}

  ngOnInit(): void {
    this.cursorServicio.inicializar();
  }
}
