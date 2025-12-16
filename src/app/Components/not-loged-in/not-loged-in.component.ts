import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { APIconnectionService } from '../../Services/apiconnection.service';

@Component({
  selector: 'app-not-loged-in',
  imports: [],
  templateUrl: './not-loged-in.component.html',
  styleUrl: './not-loged-in.component.scss'
})
export class NotLogedInComponent {
  constructor(public routeR: Router, private http : APIconnectionService){

  }
  goToLogIn(){
    this.routeR.navigate(["/login"])
  }

  closeCreateLogIn(){
    this.http.transferCloseCreateOrLog.next(false);
  }
}
