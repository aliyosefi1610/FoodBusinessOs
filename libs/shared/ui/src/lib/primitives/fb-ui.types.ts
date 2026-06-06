import { TemplateRef } from '@angular/core';

export type FbSize = 'small' | 'medium' | 'large';
export type FbSeverity = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'help' | 'contrast';
export type FbButtonVariant = 'solid' | 'outlined' | 'text';
export type FbDensity = 'compact' | 'comfortable' | 'spacious';
export type FbTextAlign = 'start' | 'center' | 'end';
export type FbSortDirection = 'asc' | 'desc';
export type FbThemeMode = 'light' | 'dark' | 'system';

export interface FbSelectOption<TValue = unknown> {
  label: string;
  value: TValue;
  disabled?: boolean;
  icon?: string;
  description?: string;
}

export interface FbAction {
  id: string;
  label: string;
  icon?: string;
  severity?: FbSeverity;
  disabled?: boolean;
}

export interface FbBreadcrumbItem {
  label: string;
  routerLink?: string | unknown[];
  icon?: string;
  disabled?: boolean;
}

export interface FbTableColumn<TRow = unknown> {
  field: keyof TRow | string;
  header: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  align?: FbTextAlign;
  template?: TemplateRef<{ $implicit: TRow; row: TRow; value: unknown }>;
}

export interface FbDataGridColumn<TRow = unknown> extends FbTableColumn<TRow> {
  visible?: boolean;
  frozen?: boolean;
}

export interface FbTabItem {
  id: string;
  label: string;
  icon?: string;
  disabled?: boolean;
}

export interface FbStepItem {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface FbLanguageOption {
  code: string;
  labelKey: string;
  direction: 'rtl' | 'ltr';
}
