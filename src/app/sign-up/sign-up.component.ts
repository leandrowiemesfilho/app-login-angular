import { Component } from '@angular/core';
import {FormErrorComponent} from '../form-error/form-error.component';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../auth.service';

@Component({
  selector: 'app-sign-up',
  imports: [
    FormErrorComponent,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})
export class SignUpComponent {
  signUpForm: FormGroup;

  constructor(private formBuilder: FormBuilder,
              private authService: AuthService) {
    this.signUpForm = this.formBuilder.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSignUp() {
    this.authService.signUp(this.signUpForm.value).subscribe({
      next: (response) => {
        console.log('Sign-up successful', response);
      },
      error: (error) => {
        console.error('Sign-up failed', error);
      },
      complete: () => {
        console.log('Sign-up completed');
      }
    });
  }
}
