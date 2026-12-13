import { Pipe, PipeTransform } from '@angular/core';
import { TranslationService } from '../services/translation.service';

// Impuro para que el texto cambie al momento cuando se cambia de idioma
@Pipe({
  name: 'translate',
  standalone: true,
  pure: false
})
export class TranslatePipe implements PipeTransform {
  constructor(private translationService: TranslationService) {}

  transform(key: string): string {
    return this.translationService.translate(key);
  }
}
