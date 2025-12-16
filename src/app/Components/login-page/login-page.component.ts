import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { APIconnectionService } from '../../Services/apiconnection.service';
import { CookieService } from 'ngx-cookie-service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  
  private readonly _http : APIconnectionService = inject(APIconnectionService);
  private readonly _router : Router = inject(Router);
  _cookies : CookieService = inject(CookieService);
  

  badRequest: string = ""
  isRegistered: any = ""
  isLogedIn: boolean = false;

  public logInForm: FormGroup = new FormGroup({
    email: new FormControl("", [ Validators.required, Validators.email]),
    password: new FormControl("", [Validators.required, Validators.minLength(8)]),
  })

  logInAccount(){
    this._http.logIn(this.logInForm.value).subscribe({
      next: (data : any) => {
        this.isLogedIn = true;
        this._cookies.set("userLogedIn", data.access_token)
         setTimeout(() => {
          this._router.navigate(["/"])
        }, 1500);
        this.badRequest = ""
      },
      error: (data: any) => {
        this.badRequest = data.error.error
      }
      
    })
  }
}
