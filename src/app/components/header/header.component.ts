import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { TranslationService } from '../../services/translation.service';
import { Language } from '../../i18n/translations';
import { TranslatePipe } from '../../pipes/translate.pipe';

const SECTIONS = ['inicio', 'sobre-mi', 'proyectos', 'habilidades', 'contacto'];
const HEADER_OFFSET = 80;
const ACTIVE_MARGIN = 150;

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  showMenu = false;
  activeSection = 'inicio';

  constructor(private themeService: ThemeService, private translationService: TranslationService) {}

  get selectedLanguage(): Language {
    return this.translationService.language;
  }

  get isLightTheme(): boolean {
    return this.themeService.theme === 'light';
  }

  // Marca en el menú la sección que se está viendo
  @HostListener('window:scroll')
  onWindowScroll(): void {
    const scrollPosition = window.scrollY;

    // Al llegar al final de la página se marca la última sección
    if (window.innerHeight + scrollPosition >= document.documentElement.scrollHeight - 2) {
      this.activeSection = SECTIONS[SECTIONS.length - 1];
      return;
    }

    if (scrollPosition < ACTIVE_MARGIN) {
      this.activeSection = 'inicio';
      return;
    }

    for (const section of SECTIONS) {
      const element = document.getElementById(section);
      if (!element) continue;
      const top = element.offsetTop - ACTIVE_MARGIN;
      if (scrollPosition >= top && scrollPosition < top + element.offsetHeight) {
        this.activeSection = section;
      }
    }
  }

  scrollToSection(section: string): void {
    const element = document.getElementById(section);
    if (!element) return;

    // La sección se marca sola al llegar, siguiendo el scroll
    window.scrollTo({ top: element.offsetTop - HEADER_OFFSET, behavior: 'smooth' });
    this.showMenu = false;
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  changeLanguage(language: Language): void {
    this.translationService.setLanguage(language);
  }

  toggleMenu(): void {
    this.showMenu = !this.showMenu;
  }
}
