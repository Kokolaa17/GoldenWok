import { Component, OnInit } from '@angular/core';
import { APIconnectionService } from '../apiconnection.service';
import { UserInfo } from '../user-info';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-page',
  imports: [],
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.scss'
})
export class UserPageComponent implements OnInit{
  constructor(private http: APIconnectionService, private cookies : CookieService, public Router : Router){
    
  }
  ngOnInit(): void {
    this.getUserInfo();
  }

  public userInfo!: UserInfo;

  getUserInfo() {
    this.http.getUserPage().subscribe({
      next: (data : UserInfo) => this.userInfo = data
    })
  }

  logOut(){
    this.cookies.delete("userLogedIn")
    this.Router.navigate(["/"])
  }
}
