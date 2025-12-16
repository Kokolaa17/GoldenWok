import { Component, inject, OnInit,} from '@angular/core';
import { APIconnectionService } from '../../Services/apiconnection.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { NotLogedInComponent } from "../not-loged-in/not-loged-in.component";
import { FilterComponent } from './filter/filter.component';

@Component({
  selector: 'app-ordering-page',
  imports: [NotLogedInComponent, FilterComponent],
  templateUrl: './ordering-page.component.html',
  styleUrl: './ordering-page.component.scss'
})
export class OrderingPageComponent implements OnInit {

  private readonly _http : APIconnectionService = inject(APIconnectionService);
  private readonly _routing : Router = inject(Router);
  private readonly _activatedR : ActivatedRoute = inject(ActivatedRoute);
  _cookies : CookieService = inject(CookieService);
 
  ngOnInit() {
    this.categorysAndAllProducts()
    this.getNoAccountAction()
  }

  displayProducts:any;
  foodCategorys: any;
  allFood: any;
  filteredFoodByCategory:any;
  showNotLogedIn: boolean = false;
  

  categorysAndAllProducts(){
    const reslovedData = this._activatedR.snapshot.data['productsAndCategorys']
    this.displayProducts = reslovedData.products
    this.foodCategorys = reslovedData.categories
  }

  allProducts(){
    this._http.getAllProducts().subscribe((data : any) => {
      this.displayProducts = data
    })
  }

  filterByCategory(categoryId: number){
    this._http.categoryFiltration(categoryId).subscribe((data: any) => this.displayProducts = data.products);
  }
  
  showDetails(details: any){
    this._routing.navigate(["/details"], {queryParams: details})
  }

  addToCart(food: any) {
    if(this._cookies.check("userLogedIn")){
        let cartInfo = {
          quantity: 1,
          price: food.price,
          productId: food.id,
        };
      
        this._http.addToCart(cartInfo).subscribe(() => {
          this.getCartItems()
          document.getElementById(`${food.id}`)!.style.display = "flex"
          
          setTimeout(() => {
            document.getElementById(`${food.id}`)!.style.display = "none"
          }, 2000);
        });
    }
    else {
      this.showNotLogedIn = true;
    }
  }

   getCartItems(){
    this._http.getCart().subscribe((data : any) => {
      console.log(data.length)
      this._http.transferProductsInCart.next(data.length)
    })
  }

  getNoAccountAction(){
    this._http.transferCloseCreateOrLog.subscribe((data: boolean) => this.showNotLogedIn = data)
  }

  getProductsFromFilter(products : any){
    this.displayProducts = products
  }
}
