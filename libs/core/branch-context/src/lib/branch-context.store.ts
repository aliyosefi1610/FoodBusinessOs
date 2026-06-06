import { computed, Injectable, signal } from '@angular/core';

export interface FbBranch {
  id: string;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class BranchContextStore {
  private readonly branchesSignal = signal<readonly FbBranch[]>([
    { id: 'central', name: 'Central Branch' },
    { id: 'north', name: 'North Branch' },
  ]);
  private readonly activeBranchIdSignal = signal('central');

  readonly branches = this.branchesSignal.asReadonly();
  readonly activeBranchId = this.activeBranchIdSignal.asReadonly();
  readonly activeBranch = computed(() => this.branches().find((branch) => branch.id === this.activeBranchId()) ?? this.branches()[0]);

  setActiveBranch(branchId: string): void {
    this.activeBranchIdSignal.set(branchId);
  }
}

