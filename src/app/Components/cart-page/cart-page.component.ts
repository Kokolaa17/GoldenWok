import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { APIconnectionService } from '../../Services/apiconnection.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-cart-page',
  imports: [RouterModule],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss'
})
export class CartPageComponent implements OnInit {

  private readonly _http : APIconnectionService = inject(APIconnectionService);
  private readonly _activeR : ActivatedRoute = inject(ActivatedRoute);
  _cookies : CookieService = inject(CookieService);
 
  ngOnInit(): void {
    this.getCartProducts();
    this.getCartItems();
  }

  public cartItems:any [] = [];

  getCartProducts(){
    this.cartItems = this._activeR.snapshot.data['cartProducts'];
  }

  getCartItems(){
    this._http.getCart().subscribe((data : any) => {
      this._http.transferProductsInCart.next(data.length)
      this.cartItems = data
    })
  }

  chooseQuantityDecrease(dish : any){
    console.log(dish)
     if(this._cookies.check("userLogedIn")){
      let quantity = dish.quantity

      if(quantity > 0) {
        quantity--
      }

        let cartInfo = {
          quantity: quantity,
          price: dish.price,
          productId: dish.product.id,
        };
      
        this._http.updateQuantity(cartInfo).subscribe({
          next: (data : any) => this.getCartItems()
        })
      }
    }

    chooseQuantityIncrease(dish : any){
    console.log(dish)
     if(this._cookies.check("userLogedIn")){
      let quantity = dish.quantity

      quantity++

      let cartInfo = {
        quantity: quantity,
        price: dish.price,
        productId: dish.product.id,
      };
    
      this._http.updateQuantity(cartInfo).subscribe({
        next: (data : any) => this.getCartItems()
      })
      }
    }

    deleteItemFromCart(dishID : any){
      this._http.deleteFormCart(dishID).subscribe({
        next: (data : any) => this.getCartItems()
      })
    }
}
