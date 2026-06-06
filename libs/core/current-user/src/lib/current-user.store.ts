import { Injectable, signal } from '@angular/core';

export interface FbCurrentUser {
  id: string;
  name: string;
  role: string;
  initials: string;
}

@Injectable({ providedIn: 'root' })
export class CurrentUserStore {
  private readonly userSignal = signal<FbCurrentUser>({
    id: 'user-admin',
    name: 'ERP Admin',
    role: 'Owner',
    initials: 'EA',
  });

  readonly user = this.userSignal.asReadonly();

  setUser(user: FbCurrentUser): void {
    this.userSignal.set(user);
  }
}

