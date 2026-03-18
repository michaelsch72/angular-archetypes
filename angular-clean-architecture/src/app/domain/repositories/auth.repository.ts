import { Observable } from 'rxjs';
import { AuthToken, User } from '../models/auth.model';

export abstract class AuthRepository {
  abstract login(email: string, password: string): Observable<AuthToken>;
  abstract getProfile(token: string): Observable<User>;
}
