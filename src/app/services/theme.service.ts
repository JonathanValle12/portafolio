import { Injectable } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private currentTheme: Theme = localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';

  get theme(): Theme {
    return this.currentTheme;
  }

  init(): void {
    this.loadThemeCSS(this.currentTheme);
  }

  toggle(): void {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem(STORAGE_KEY, this.currentTheme);
    this.loadThemeCSS(this.currentTheme);
  }

  // Cambia el archivo CSS del tema, creando el <link> la primera vez
  private loadThemeCSS(theme: Theme): void {
    let link = document.getElementById('theme-link') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = 'theme-link';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = `assets/css/theme-${theme}.css`;
  }
}
