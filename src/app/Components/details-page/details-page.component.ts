import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { APIconnectionService } from '../../Services/apiconnection.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-details-page',
  imports: [RouterModule],
  templateUrl: './details-page.component.html',
  styleUrl: './details-page.component.scss'
})
export class DetailsPageComponent implements OnInit {

  private readonly _http : APIconnectionService = inject(APIconnectionService)
  private readonly _activeR : ActivatedRoute = inject(ActivatedRoute)
  _cookies : CookieService = inject(CookieService)

  details:any;

  ngOnInit(): void {
    this.getDetails()
  }


  getDetails(){
    this._activeR.queryParams.subscribe((data:any) => this.details = data)
  }

  addToCart(food: any) {
    if(this._cookies.check("userLogedIn")){
        let cartInfo = {
          quantity: 1,
          price: food.price,
          productId: food.id,
        };
      
        this._http.addToCart(cartInfo).subscribe(() => {
          alert("Product added to cart successfully!")
        });

        this.getCartItems()
    }
    else {
      alert("You need to be logged in to perform this action!")
    }
  }

  getCartItems(){
    this._http.getCart().subscribe((data : any) => {
      this._http.transferProductsInCart.next(data.length)
    })
  }

}
