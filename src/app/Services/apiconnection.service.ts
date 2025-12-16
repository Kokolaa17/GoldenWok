import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Category } from '../Interfaces/category';
import { CategoryProducts } from '../Interfaces/category-products';
import { CartProduct } from '../Interfaces/cart-product';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class APIconnectionService {

  private readonly _http : HttpClient = inject(HttpClient);

  public transferProductsInCart: Subject<number> = new Subject;
  public transferCloseCreateOrLog: BehaviorSubject<boolean> = new BehaviorSubject(false);

  getCategorys(){
    return this._http.get<Category[]>("https://restaurant.stepprojects.ge/api/Categories/GetAll")
  }

  getAllProducts(){
    return this._http.get<CategoryProducts>("https://restaurant.stepprojects.ge/api/Products/GetAll")
  }

  categoryFiltration(categoryId : number){
    return this._http.get(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${categoryId}`)
  }

  getCart(){
    return this._http.get("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
  }

  register(body : any){
    return this._http.post("https://api.everrest.educata.dev/auth/sign_up", body)
  }

  logIn(body : any){
    return this._http.post("https://api.everrest.educata.dev/auth/sign_in", body)
  }

  getUserPage(){
    return this._http.get<any>("https://api.everrest.educata.dev/auth")
  }

  addToCart(body: CartProduct) {
    return this._http.post("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", body)
  }

  updateQuantity(body : CartProduct){
    return this._http.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", body)
  }

  deleteFormCart(itemToDelete : number){
    return this._http.delete(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${itemToDelete}`)
  }

  getFilteredProducts(vegetarian: boolean, nuts: boolean, spiciness: number){
    return this._http.get(`https://restaurant.stepprojects.ge/api/Products/GetFiltered?vegeterian=${vegetarian}&nuts=${nuts}&spiciness=${spiciness}`)
  }
}
