import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private key = 'admin_logged';

  // credenciales (puedes cambiarlas)
  private adminUser = 'admin';
  private adminPass = '1234';

  login(user: string, pass: string): boolean {
    if (user === this.adminUser && pass === this.adminPass) {
      localStorage.setItem(this.key, 'true');
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.key);
  }

  isLogged(): boolean {
    return localStorage.getItem(this.key) === 'true';
  }
}
