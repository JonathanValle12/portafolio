import { Injectable } from '@angular/core';
import { Language, TRANSLATIONS } from '../i18n/translations';

const STORAGE_KEY = 'language';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLanguage: Language = this.savedLanguage();

  get language(): Language {
    return this.currentLanguage;
  }

  setLanguage(language: Language): void {
    this.currentLanguage = language;
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }

  translate(key: string): string {
    return TRANSLATIONS[this.currentLanguage][key] ?? key;
  }

  // Idioma guardado de la visita anterior; español por defecto
  private savedLanguage(): Language {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es';
  }
}
