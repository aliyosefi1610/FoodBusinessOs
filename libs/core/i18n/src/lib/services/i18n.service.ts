import { effect, inject, Injectable } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { DirectionService } from './direction.service';
import { I18nStore } from '../store/i18n.store';
import { FbLanguageCode } from '../i18n.types';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly transloco = inject(TranslocoService);
  private readonly directionService = inject(DirectionService);
  private readonly store = inject(I18nStore);

  readonly language = this.store.language;
  readonly direction = this.store.direction;

  constructor() {
    effect(() => {
      this.transloco.setActiveLang(this.store.language());
      this.directionService.initialize();
    });
  }

  initialize(): void {
    const language = this.store.restore();
    this.transloco.setActiveLang(language);
    this.directionService.initialize();
  }

  setLanguage(language: FbLanguageCode): void {
    this.store.setLanguage(language);
  }
}

