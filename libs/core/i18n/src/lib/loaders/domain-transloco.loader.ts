import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Translation, TranslocoLoader, TranslocoLoaderData } from '@jsverse/transloco';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DomainTranslocoLoader implements TranslocoLoader {
  private readonly http = inject(HttpClient);

  getTranslation(language: string, data?: TranslocoLoaderData): Observable<Translation> {
    const normalizedScope = data?.scope ?? 'shared-ui';
    return this.http.get<Translation>(`/assets/i18n/${normalizedScope}/${language}.json`);
  }
}
