export type FbThemeMode = 'light' | 'dark' | 'system';
export type FbResolvedTheme = 'light' | 'dark';

export interface FbThemeDefinition {
  id: string;
  label: string;
  mode: FbResolvedTheme;
  tokens: Record<string, string>;
}

export interface FbThemeState {
  mode: FbThemeMode;
  resolvedTheme: FbResolvedTheme;
}

