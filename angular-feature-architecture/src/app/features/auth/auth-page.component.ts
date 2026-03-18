import { Component } from '@angular/core';
import { LoginComponent } from '../ui/login/login.component';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [LoginComponent],
  template: `
    <div class="page-container">
      <h1>Authentication Feature Page</h1>
      <app-login></app-login>
    </div>
  `,
  styles: [`
    .page-container { padding: 40px; text-align: center; }
  `]
})
export class AuthPageComponent {}
