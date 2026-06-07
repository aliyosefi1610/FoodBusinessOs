import { Injectable } from '@angular/core';
import { AppConfigService, FbApiEndpointMap } from '../config';

@Injectable({ providedIn: 'root' })
export class ApiUrlService {
  constructor(private readonly config: AppConfigService) {}

  url(endpointKey: string, params: Record<string, string | number> = {}): string {
    const path = this.endpoint(endpointKey);
    return this.absolute(path, params);
  }

  absolute(path: string, params: Record<string, string | number> = {}): string {
    const api = this.config.api;
    const normalizedBase = trimRight(api.baseUrl);
    const normalizedPrefix = normalizeSegment(api.prefix);
    const normalizedPath = normalizeSegment(applyParams(path, params));

    return `${normalizedBase}${normalizedPrefix}${normalizedPath}`;
  }

  endpoint(endpointKey: string): string {
    const parts = endpointKey.split('.');
    let current: string | FbApiEndpointMap = this.config.api.endpoints;

    for (const part of parts) {
      if (typeof current === 'string' || !(part in current)) {
        throw new Error(`API endpoint "${endpointKey}" is not defined in app-config.json.`);
      }

      current = current[part];
    }

    if (typeof current !== 'string') {
      throw new Error(`API endpoint "${endpointKey}" must resolve to a string path.`);
    }

    return current;
  }
}

function applyParams(path: string, params: Record<string, string | number>): string {
  return Object.entries(params).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, encodeURIComponent(String(value))), path);
}

function normalizeSegment(value: string): string {
  const trimmed = value.trim();

  if (!trimmed) {
    return '';
  }

  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

function trimRight(value: string): string {
  return value.replace(/\/+$/, '');
}
