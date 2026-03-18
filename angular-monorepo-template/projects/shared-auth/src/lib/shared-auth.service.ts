import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedAuthService {
  private user = signal<{name: string} | null>(null);
  
  userInfo = this.user.asReadonly();

  login(name: string) {
    this.user.set({ name });
  }

  logout() {
    this.user.set(null);
  }
}
