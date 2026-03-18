import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="login-container">
      <h2>SPA Template Login</h2>
      <form (submit)="onLogin($event)">
        <input type="email" [(ngModel)]="email" name="email" placeholder="Email" required>
        <input type="password" [(ngModel)]="password" name="password" placeholder="Password" required>
        <button type="submit">Login</button>
      </form>
    </div>
  `,
  styles: [`
    .login-container { padding: 2rem; border-radius: 8px; background: #fff; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); width: 100%; max-width: 400px; margin: 4rem auto; }
    form { display: flex; flex-direction: column; gap: 1rem; }
    input { padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; }
    button { padding: 0.75rem; background: #000; color: #fff; border: none; border-radius: 4px; cursor: pointer; }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  email = '';
  password = '';

  onLogin(event: Event) {
    event.preventDefault();
    console.log('SPA Login attempt:', this.email);
    this.authService.login(this.email, this.password).subscribe({
      next: (res) => console.log('Login successful', res),
      error: (err) => console.error('Login failed', err)
    });
  }
}
