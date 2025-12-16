import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { APIconnectionService } from '../../Services/apiconnection.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './register-page.component.html',
  styleUrl: './register-page.component.scss'
})
export class RegisterPageComponent {

  private readonly _http : APIconnectionService = inject(APIconnectionService);
  private readonly _router : Router = inject(Router);


  badRequest: string = ""
  badRequestKeys: string[] = []
  isRegistered: any = ""
  showErrors: boolean = false;

  public createAccount: FormGroup = new FormGroup({
    firstName: new FormControl("", [ Validators.required, Validators.minLength(2)]),
    lastName: new FormControl("", [ Validators.required, Validators.minLength(2)]),
    email: new FormControl("", [ Validators.required, Validators.email]),
    password: new FormControl("", [Validators.required, Validators.minLength(8)]),
    age: new FormControl("",  Validators.required),
    address: new FormControl("",),
    phone: new FormControl("+995",[Validators.required, Validators.maxLength(13)]),
    zipcode: new FormControl("", [ Validators.required]),
    avatar: new FormControl("", [Validators.required]),
    gender: new FormControl("", Validators.required),
  })

  registerAccount(){
    this._http.register(this.createAccount.value).subscribe({
      next: (data: any) => {
        this.isRegistered = true;
        this.showErrors = false;
        console.log(data)
        setTimeout(() => {
          this.closeSignUp()
        }, 1500);
      },
      error: (data: any) => {
        this.badRequest = data.error.error
        this.badRequestKeys = data.error.errorKeys
        this.isRegistered = false;
        this.showErrors = true;
        console.log(data)
      }
    })
  }

  closeSignUp(){
    this._router.navigate(["/login"])
  }
}
