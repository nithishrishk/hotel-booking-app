import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatSelectModule, MatButtonModule, MatSnackBarModule, MatTabsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  socialLoginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });

    this.socialLoginForm = this.fb.group({
      username: ['', Validators.required],
      provider: ['Google', Validators.required]
    });
  }

  onLocalLogin() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      this.authService.login(username, password).subscribe({
        next: (res) => {
          this.redirectBasedOnRole(res.role);
        },
        error: () => {
          this.snackBar.open('Invalid credentials', 'Close', { duration: 3000 });
        }
      });
    }
  }

  onSocialLogin() {
    if (this.socialLoginForm.valid) {
      const { username, provider } = this.socialLoginForm.value;
      
      // We use the username as the providerId for the mock, so you can log back into the same account!
      const mockId = `mock-id-${username}`;
      
      this.authService.socialLogin(provider, mockId, username).subscribe({
        next: (res) => {
          this.redirectBasedOnRole(res.role);
        },
        error: () => {
          this.snackBar.open('Social login failed', 'Close', { duration: 3000 });
        }
      });
    }
  }

  private redirectBasedOnRole(role: string) {
    if (role === 'Owner') {
      this.router.navigate(['/owner/rooms']);
    } else {
      this.router.navigate(['/customer/book-room']);
    }
  }
}

