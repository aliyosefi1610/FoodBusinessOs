import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { I18nStore } from '../store/i18n.store';

@Injectable({ providedIn: 'root' })
export class DirectionService {
  private readonly document = inject(DOCUMENT);
  private readonly rendererFactory = inject(RendererFactory2);
  private readonly store = inject(I18nStore);
  private readonly renderer: Renderer2 = this.rendererFactory.createRenderer(null, null);

  constructor() {
    effect(() => {
      this.applyDirection();
    });
  }

  initialize(): void {
    this.applyDirection();
  }

  private applyDirection(): void {
    const direction = this.store.direction();
    const language = this.store.language();
    const root = this.document.documentElement;
    const body = this.document.body;

    this.renderer.setAttribute(root, 'dir', direction);
    this.renderer.setAttribute(root, 'lang', language);
    this.renderer.setAttribute(root, 'data-fb-dir', direction);
    this.renderer.setAttribute(body, 'dir', direction);
    this.renderer.setAttribute(body, 'data-fb-dir', direction);
  }
}

