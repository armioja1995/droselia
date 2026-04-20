import { AfterViewInit, Component, HostListener, OnInit, signal } from '@angular/core';
import { NavegacionComponente } from './core/layout/navegacion/componentes/navegacion.componente';
import { CursorComponente } from './core/components/cursor/cursor.componente';
import { HeroComponente } from './modules/hero/componentes/hero.componente';
import { ProductosComponente } from './modules/productos/componentes/productos.componente';
import { MaterialesComponente } from './modules/materiales/componentes/materiales.componente';
import { GaleriaComponente } from './modules/galeria/componentes/galeria.componente';
import { EventosComponente } from './modules/eventos/componentes/eventos.componente';
import { SocialComponente } from './modules/social/componentes/social.componente';
import { ProcesoComponente } from './modules/proceso/componentes/proceso.componente';
import { FranjaCtaComponente } from './modules/franja-cta/componentes/franja-cta.componente';
import { ContactoComponente } from './modules/contacto/componentes/contacto.componente';
import { PiePaginaComponente } from './core/layout/pie-pagina/componentes/pie-pagina.componente';
import { FlotanteWhatsappComponente } from './shared/components/flotante-whatsapp/flotante-whatsapp.componente';
import { LightboxComponente } from './core/components/lightbox/lightbox.componente';
import { DesplazamientoServicio } from './core/services/desplazamiento.servicio';
import { RevelacionServicio } from './core/services/revelacion.servicio';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavegacionComponente,
    CursorComponente,
    HeroComponente,
    ProductosComponente,
    MaterialesComponente,
    GaleriaComponente,
    EventosComponente,
    SocialComponente,
    ProcesoComponente,
    FranjaCtaComponente,
    ContactoComponente,
    PiePaginaComponente,
    FlotanteWhatsappComponente,
    LightboxComponente,
  ],
  templateUrl: './app.componente.html',
  styleUrls: ['./app.componente.scss'],
})
export class AppComponente implements OnInit, AfterViewInit {
  readonly progresoScroll = signal(0);
  readonly mostrarVolverArriba = signal(false);

  constructor(
    private desplazamientoServicio: DesplazamientoServicio,
    private revelacionServicio: RevelacionServicio,
  ) {}

  ngOnInit(): void {
    this.desplazamientoServicio.inicializar();
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.revelacionServicio.inicializar());
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const el = document.documentElement;
    const scrolled = el.scrollTop || document.body.scrollTop;
    const total = el.scrollHeight - el.clientHeight;
    this.progresoScroll.set(total > 0 ? (scrolled / total) * 100 : 0);
    this.mostrarVolverArriba.set(scrolled > 400);
  }

  volverArriba(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
