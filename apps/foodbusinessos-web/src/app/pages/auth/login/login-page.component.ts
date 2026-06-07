import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { email, form, minLength, required, submit } from '@angular/forms/signals';
import { ApiErrorService, AppConfigService } from '@foodbusinessos/core/api';
import { AuthFacade } from '@foodbusinessos/core/auth';
import { FbButtonComponent, FbCardComponent, FbInputComponent, FbPasswordComponent } from '@foodbusinessos/shared/ui';
import { firstValueFrom } from 'rxjs';

interface LoginFormModel {
  tenantId: string;
  email: string;
  password: string;
  deviceName: string;
}

@Component({
  selector: 'fb-login-page',
  standalone: true,
  imports: [FbButtonComponent, FbCardComponent, FbInputComponent, FbPasswordComponent],
  template: `
    <section class="login-page" dir="rtl">
      <div class="login-page__brand">
        <span class="login-page__mark">FB</span>
        <div>
          <h1>ورود به FoodBusiness</h1>
          <p>برای ادامه، اطلاعات حساب رستوران را وارد کنید.</p>
        </div>
      </div>

      <fb-card styleClass="login-card">
        <form class="login-form" (submit)="submit($event)" novalidate>
          <fb-input
            label="شناسه تننت"
            [field]="loginForm.tenantId"
            placeholder="00000000-0000-0000-0000-000000000000"
            autocomplete="organization"
          />

          <fb-input
            label="ایمیل"
            [field]="loginForm.email"
            type="email"
            placeholder="manager@example.com"
            autocomplete="email"
          />

          <fb-password
            label="رمز عبور"
            [field]="loginForm.password"
            placeholder="رمز عبور"
            autocomplete="current-password"
          />

<!--          <fb-input-->
<!--            label="نام دستگاه"-->
<!--            [field]="loginForm.deviceName"-->
<!--            placeholder="Back Office"-->
<!--            autocomplete="off"-->
<!--          />-->

          @if (errorMessage()) {
            <p class="login-form__error">{{ errorMessage() }}</p>
          }

          <fb-button
            label="ورود"
            icon="pi pi-sign-in"
            iconPosition="right"
            styleClass="login-form__submit"
            [loading]="loginForm().submitting()"
            [disabled]="submitDisabled()"
            (pressed)="submit()"
          />
        </form>
      </fb-card>
    </section>
  `,
  styleUrl: './login-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  private readonly auth = inject(AuthFacade);
  private readonly apiError = inject(ApiErrorService);
  private readonly config = inject(AppConfigService);
  private readonly router = inject(Router);

  readonly loginModel = signal<LoginFormModel>({
    tenantId: '',
    email: '',
    password: '',
    deviceName: this.config.auth.defaultDeviceName,
  });
  readonly loginForm = form(this.loginModel, (path) => {
    required(path.tenantId, { message: 'شناسه تننت الزامی است.' });
    required(path.email, { message: 'ایمیل الزامی است.' });
    email(path.email, { message: 'فرمت ایمیل درست نیست.' });
    required(path.password, { message: 'رمز عبور الزامی است.' });
    minLength(path.password, 8, { message: 'رمز عبور باید حداقل ۸ کاراکتر باشد.' });
    required(path.deviceName, { message: 'نام دستگاه الزامی است.' });
  });
  readonly errorMessage = signal('');

  readonly submitDisabled = computed(() => this.loginForm().submitting());

  async submit(event?: Event): Promise<void> {
    event?.preventDefault();
    this.errorMessage.set('');

    await submit(this.loginForm, {
      ignoreValidators: 'none',
      onInvalid: () => this.markLoginFormTouched(),
      action: async (field) => {
        try {
          await firstValueFrom(this.auth.login(field().value()));
          await this.router.navigateByUrl('/dashboard');
          return undefined;
        } catch (error: unknown) {
          const apiError = this.apiError.normalize(error);
          this.errorMessage.set(apiError.message);
          return [{ kind: 'server', message: apiError.message }];
        }
      },
    });
  }

  private markLoginFormTouched(): void {
    this.loginForm.tenantId().markAsTouched();
    this.loginForm.email().markAsTouched();
    this.loginForm.password().markAsTouched();
    this.loginForm.deviceName().markAsTouched();
  }
}
