import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { FbResolvedTheme, FbThemeMode } from '../theme.types';
import { ThemeStore } from '../store/theme.store';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly rendererFactory = inject(RendererFactory2);
  private readonly store = inject(ThemeStore);
  private readonly renderer: Renderer2 = this.rendererFactory.createRenderer(null, null);
  private readonly mediaQuery = this.createSystemThemeQuery();

  constructor() {
    this.mediaQuery?.addEventListener('change', () => this.applyTheme(this.store.mode()));

    effect(() => {
      this.applyTheme(this.store.mode());
    });
  }

  initialize(): void {
    const mode = this.store.restore();
    this.applyTheme(mode);
  }

  setTheme(mode: FbThemeMode): void {
    this.store.setMode(mode);
  }

  toggleTheme(): void {
    this.setTheme(this.store.resolvedTheme() === 'dark' ? 'light' : 'dark');
  }

  private applyTheme(mode: FbThemeMode): void {
    const resolvedTheme = this.resolveTheme(mode);
    const root = this.document.documentElement;
    const body = this.document.body;

    this.store.setResolvedTheme(resolvedTheme);
    this.renderer.setAttribute(root, 'data-fb-theme', resolvedTheme);
    this.renderer.setAttribute(root, 'data-fb-theme-mode', mode);
    this.renderer.setAttribute(body, 'data-fb-theme', resolvedTheme);
  }

  private resolveTheme(mode: FbThemeMode): FbResolvedTheme {
    if (mode === 'system') {
      return this.mediaQuery?.matches ? 'dark' : 'light';
    }

    return mode;
  }

  private createSystemThemeQuery(): MediaQueryList | null {
    if (typeof matchMedia === 'undefined') {
      return null;
    }

    return matchMedia('(prefers-color-scheme: dark)');
  }
}

