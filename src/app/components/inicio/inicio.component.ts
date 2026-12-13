import { AfterViewInit, Component, HostListener } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { SobreMiComponent } from '../sobre-mi/sobre-mi.component';
import { ProyectosComponent } from '../proyectos/proyectos.component';
import { HabilidadesComponent } from '../habilidades/habilidades.component';
import { ContactoComponent } from '../contacto/contacto.component';
import { TranslatePipe } from '../../pipes/translate.pipe';

const CV_PATH = 'assets/docs/curriculum-vitae.pdf';
const SCROLL_KEY = 'scroll-inicio';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [HeaderComponent, SobreMiComponent, ProyectosComponent, HabilidadesComponent, ContactoComponent, TranslatePipe],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent implements AfterViewInit {
  constructor() {
    history.scrollRestoration = 'manual';
  }

  ngAfterViewInit(): void {
    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (saved) {
      window.scrollTo({ top: Number(saved), behavior: 'instant' });
    }
  }

  @HostListener('window:pagehide')
  saveScroll(): void {
    sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
  }

  downloadCV(): void {
    const link = document.createElement('a');
    link.href = CV_PATH;
    link.download = 'curriculum-vitae-jonathan-valle.pdf';
    link.click();
  }
}
