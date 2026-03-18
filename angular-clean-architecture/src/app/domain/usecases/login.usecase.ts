import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthToken } from '../models/auth.model';
import { AuthRepository } from '../repositories/auth.repository';

@Injectable({
  providedIn: 'root'
})
export class LoginUseCase {
  private repository = inject(AuthRepository);

  execute(email: string, password: string): Observable<AuthToken> {
    return this.repository.login(email, password);
  }
}
