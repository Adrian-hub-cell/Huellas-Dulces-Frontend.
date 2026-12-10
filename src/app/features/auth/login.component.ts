
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { RealtimeService } from '../../core/services/realtime.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="form-page login-page">
      <a routerLink="/" class="back-link">← Volver al catálogo</a>

      <div class="form-heading">
        <span class="eyebrow">BIENVENIDO DE NUEVO</span>
        <h1>Iniciar sesión</h1>
        <p>Ingresa con tu cuenta para gestionar el catálogo.</p>
      </div>

      <form class="product-form" [formGroup]="form" (ngSubmit)="submit()">
        <label>
          Usuario
          <input formControlName="username" autocomplete="username"
            placeholder="Nombre de usuario">
          @if (form.controls.username.touched && form.controls.username.invalid) {
            <small class="field-error">Escribe tu usuario.</small>
          }
        </label>

        <label>
          Contraseña
          <div class="password-field">
            <input
              [type]="showPassword() ? 'text' : 'password'"
              formControlName="password"
              autocomplete="current-password"
              placeholder="Tu contraseña">
            <button
              class="password-toggle"
              type="button"
              (click)="togglePassword()"
              [attr.aria-label]="showPassword() ? 'Ocultar contraseña' : 'Mostrar contraseña'"
              [attr.aria-pressed]="showPassword()">
              @if (showPassword()) {
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8"/>
                  <path d="M9.9 5.2A11 11 0 0121 12s-3 7-9 7a10 10 0 01-5.1-1.4M6.2 6.2A13 13 0 003 12s3 7 9 7"/>
                </svg>
              } @else {
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              }
            </button>
          </div>
          @if (form.controls.password.touched && form.controls.password.invalid) {
            <small class="field-error">Escribe tu contraseña.</small>
          }
        </label>

        @if (errorMessage()) {
          <p class="field-error">{{ errorMessage() }}</p>
        }

        <button class="primary-button" type="submit" [disabled]="loading()">
          {{ loading() ? 'Ingresando...' : 'Ingresar' }}
        </button>

        <p>
          ¿No tienes una cuenta?
          <a routerLink="/crear-cuenta">Crear una cuenta</a>
        </p>
      </form>
    </section>
  `,
  styles: [`
    .password-field {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
    }

    .password-field input {
      width: 100%;
      padding-right: 48px;
    }

    .password-toggle {
      position: absolute;
      right: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      padding: 7px;
      border: none;
      background: transparent;
      color: inherit;
      cursor: pointer;
      border-radius: 50%;
    }

    .password-toggle:hover {
      background: rgba(0, 0, 0, 0.06);
    }

    .password-toggle svg {
      width: 21px;
      height: 21px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .password-toggle:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 2px;
    }
  `]
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly notifications = inject(NotificationService);
  private readonly realtime = inject(RealtimeService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly showPassword = signal(false);

  readonly form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  togglePassword(): void {
    this.showPassword.update(value => !value);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading.set(false);
        this.realtime.connect();
        this.notifications.notify('Sesión iniciada correctamente');
        this.router.navigate(['/']);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Usuario o contraseña incorrectos.');
      }
    });
  }
}
