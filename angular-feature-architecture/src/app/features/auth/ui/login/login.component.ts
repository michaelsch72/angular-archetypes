import { Component, inject } from '@angular/core';
import { AuthService } from '../data-access/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `
    <div class="auth-card">
      <h2>Feature Login</h2>
      <p>This component is scoped to the Auth Feature.</p>
      <button (click)="dummyLogin()">Simular Login</button>
    </div>
  `,
  styles: [`
    .auth-card { border: 1px dashed #ccc; padding: 20px; border-radius: 8px; max-width: 300px; margin: auto; }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);

  dummyLogin() {
    console.log('Login attempt from feature slice...');
  }
}
