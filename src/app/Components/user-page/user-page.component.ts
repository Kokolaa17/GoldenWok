import { Component, inject, OnInit } from '@angular/core';
import { APIconnectionService } from '../../Services/apiconnection.service';
import { UserInfo } from '../../Interfaces/user-info';
import { CookieService } from 'ngx-cookie-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-page',
  imports: [],
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.scss'
})
export class UserPageComponent implements OnInit{

  private readonly _router : Router = inject(Router);
  private readonly _activeR : ActivatedRoute = inject(ActivatedRoute);
  _cookies : CookieService = inject(CookieService);
  
  ngOnInit(): void {
    this.getUserInfo();
  }

  userInfo!: UserInfo;

  getUserInfo() {
    this.userInfo = this._activeR.snapshot.data['userInfo'];
  }

  logOut(){
    this._cookies.delete("userLogedIn")
    this._router.navigate(["/"])
  }
}
