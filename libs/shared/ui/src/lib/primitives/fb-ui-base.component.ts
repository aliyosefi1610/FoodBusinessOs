import { Directive, ModelSignal, WritableSignal, computed, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';

@Directive()
export abstract class FbUiBaseComponent {
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly styleClass = input<string>();
}

@Directive()
export abstract class FbFormControlBaseComponent<TValue> extends FbUiBaseComponent {
  abstract readonly value: ModelSignal<TValue>;

  readonly field = input<FieldTree<TValue>>();
  readonly label = input<string>();
  readonly placeholder = input('');
  readonly readonly = input(false);
  readonly ariaLabel = input<string>();

  readonly controlValue = computed(() => this.field()?.().value() ?? this.value());
  readonly controlDisabled = computed(() => this.disabled() || this.loading() || Boolean(this.field()?.().disabled()));
  readonly controlReadonly = computed(() => this.readonly() || Boolean(this.field()?.().readonly()));
  readonly controlInvalid = computed(() => {
    const field = this.field();
    return Boolean(field?.().invalid() && (field().touched() || field().dirty()));
  });
  readonly controlError = computed(() => this.field()?.().errors()[0]?.message ?? '');

  setControlValue(value: TValue): void {
    const field = this.field();

    if (field) {
      (field().value as WritableSignal<TValue>).set(value);
      return;
    }

    this.value.set(value);
  }

  markControlTouched(): void {
    this.field()?.().markAsTouched();
  }
}
