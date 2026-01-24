import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  user = '';
  pass = '';
  error = false;

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  ingresar() {
    if (this.auth.login(this.user, this.pass)) {
      this.router.navigate(['/admin']);
    } else {
      this.error = true;
    }
  }
}
