import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface FbApiError {
  status: number;
  message: string;
  errors: readonly string[];
}

@Injectable({ providedIn: 'root' })
export class ApiErrorService {
  normalize(error: unknown): FbApiError {
    if (!(error instanceof HttpErrorResponse)) {
      return {
        status: 0,
        message: 'خطای غیرمنتظره رخ داد.',
        errors: ['خطای غیرمنتظره رخ داد.'],
      };
    }

    const errors = extractErrors(error.error);
    const message = errors[0] ?? error.error?.detail ?? error.error?.title ?? error.message ?? 'ارتباط با سرور برقرار نشد.';

    return {
      status: error.status,
      message,
      errors: errors.length > 0 ? errors : [message],
    };
  }
}

function extractErrors(payload: unknown): string[] {
  if (!payload || typeof payload !== 'object') {
    return [];
  }

  const candidate = payload as { errors?: unknown; detail?: unknown; title?: unknown };

  if (Array.isArray(candidate.errors)) {
    return candidate.errors.filter((item): item is string => typeof item === 'string');
  }

  if (candidate.errors && typeof candidate.errors === 'object') {
    return Object.values(candidate.errors)
      .flat()
      .filter((item): item is string => typeof item === 'string');
  }

  if (typeof candidate.detail === 'string') {
    return [candidate.detail];
  }

  if (typeof candidate.title === 'string') {
    return [candidate.title];
  }

  return [];
}
