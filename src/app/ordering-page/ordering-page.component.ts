import { Component,} from '@angular/core';
import { APIconnectionService } from '../apiconnection.service';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { Category } from '../category';
import { CategoryProducts } from '../category-products';
import { NotLogedInComponent } from "../not-loged-in/not-loged-in.component";
import { FilterComponent } from "./filter/filter.component";

@Component({
  selector: 'app-ordering-page',
  imports: [NotLogedInComponent, FilterComponent],
  templateUrl: './ordering-page.component.html',
  styleUrl: './ordering-page.component.scss'
})
export class OrderingPageComponent {
  constructor(private API: APIconnectionService, public routing: Router, public cookies : CookieService){
    this.Categorys()
    this.allProducts()
    this.getNoAccountAction()
  }

  public displayProducts:any;
  public foodCategorys: any;
  public allFood: any;
  public filteredFoodByCategory:any;
  public showNotLogedIn: boolean = false;
  

  Categorys(){
    this.API.getCategorys().subscribe((data: Category[]) => this.foodCategorys = data)
  }

  allProducts(){
    this.API.getAllProducts().subscribe((data: CategoryProducts) => {
      this.displayProducts = data;
    })
  }

  filterByCategory(categoryId: number){
    this.API.categoryFiltration(categoryId).subscribe((data: any) => this.displayProducts = data.products);
  }
  
  showDetails(details: any){
    this.routing.navigate(["/details"], {queryParams: details})
  }

  addToCart(food: any) {
    if(this.cookies.check("userLogedIn")){
        let cartInfo = {
          quantity: 1,
          price: food.price,
          productId: food.id,
        };
      
        this.API.addToCart(cartInfo).subscribe(() => {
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
    this.API.getCart().subscribe((data : any) => {
      console.log(data.length)
      this.API.transferProductsInCart.next(data.length)
    })
  }

  getNoAccountAction(){
    this.API.transferCloseCreateOrLog.subscribe((data: boolean) => this.showNotLogedIn = data)
  }

  getProductsFromFilter(products : any){
    this.displayProducts = products
  }
}
