import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { BranchContextStore } from '@foodbusinessos/core/branch-context';
import { AuthSessionStore } from '../session';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const sessionStore = inject(AuthSessionStore);
  const branchContext = inject(BranchContextStore);
  const token = sessionStore.accessToken();
  const activeBranchId = branchContext.activeBranchId();

  let headers = request.headers;

  if (token) {
    headers = headers.set('Authorization', `Bearer ${token}`);
  }

  if (activeBranchId) {
    headers = headers.set('x-branch-id', activeBranchId);
  }

  return next(request.clone({ headers }));
};
