import { Component, inject } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {

  authService = inject(AuthService);
  router = inject(Router);
  fb = inject(FormBuilder);

  // Usamos nonNullable.group para evitar strings null o undefined
  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  login() {
    if (this.form.invalid) return;

    // getRawValue() produce un objeto 100% tipado sin nulls
    this.authService.login(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/nps/vote']),
      error: () => alert('Credenciales incorrectas')
    });
  }
}
