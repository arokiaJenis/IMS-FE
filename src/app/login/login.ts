import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
     showPassword = false;
     email = '';
     password = '';


  loginForm:any;
  constructor(private fb: FormBuilder, private router: Router, private auth: AuthService) {
     this.loginForm = this.fb.group({
    email: ['', Validators.required],
    password: ['', Validators.required]
  });
  }
  // reactive login form
  

   login(){

  if(this.loginForm.invalid){
    return;
  }

  const data = this.loginForm.value;

  this.auth.login(data).subscribe({
    next: (res:any) => {

      this.auth.saveUser(res);

      if(res.role === 'ADMIN'){
        this.router.navigate(['/admin']);
      }
      else if(res.role === 'HR'){
        this.router.navigate(['/hr']);
      }
      else{
        this.router.navigate(['/panel']);
      }

    },
    error: () => alert("Invalid credentials")
  });

}
  togglePassword() {
    this.showPassword = !this.showPassword;
  }


}
