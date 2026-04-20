import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CanalContacto, RedSocial } from '../../../core/models/canal-contacto.modelo';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contacto.componente.html',
  styleUrls: ['./contacto.componente.scss'],
})
export class ContactoComponente {
  readonly canales: CanalContacto[] = [
    { icono: '💬', etiqueta: 'WhatsApp principal',  valor: '+51 951 687 514',       enlace: 'https://wa.me/51951687514' },
    { icono: '📱', etiqueta: 'WhatsApp secundario', valor: '+51 957 404 347',       enlace: 'https://wa.me/51957404347' },
    { icono: '✉️', etiqueta: 'Correo electrónico',  valor: 'droseliaof@gmail.com',  enlace: 'mailto:droseliaof@gmail.com', estiloIcono: 'background:var(--mn)' },
  ];

  readonly redesSociales: RedSocial[] = [
    { icono: '📘', nombre: 'Facebook',  usuario: '@DRoselia6',           enlace: 'https://www.facebook.com/DRoselia6',   clase: 'fb' },
    { icono: '📸', nombre: 'Instagram', usuario: '@droseliaof',          enlace: 'https://www.instagram.com/droseliaof/', clase: 'ig' },
    { icono: '🎵', nombre: 'TikTok',    usuario: '@droseliaof',          enlace: 'https://www.tiktok.com/@droseliaof',   clase: 'tt' },
    { icono: '✉️', nombre: 'Email',     usuario: 'droseliaof@gmail.com', enlace: 'mailto:droseliaof@gmail.com',          clase: 'em' },
  ];
}
