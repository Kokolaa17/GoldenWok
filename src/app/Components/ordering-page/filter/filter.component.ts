import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { APIconnectionService } from '../../../Services/apiconnection.service';

@Component({
  selector: 'app-filter',
  imports: [FormsModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent {
  private readonly _http : APIconnectionService = inject(APIconnectionService);

  choosenSpicness: number = -1;
  noNuts: any = "";
  vegOnly: any = "";

  @Output() transferProducts = new EventEmitter<string>();
  
  getProductsByFilter(){
    if(this.choosenSpicness == -1){
      this._http.getAllProducts().subscribe((data : any) => this.transferProducts.emit(data))
    }
    else {
      this._http.getFilteredProducts(this.vegOnly, this.noNuts, this.choosenSpicness).subscribe((data : any) =>  this.transferProducts.emit(data))
    }
  }

  resetOptions(){
    this.choosenSpicness = -1;
    this.noNuts = false;
    this.vegOnly = false;
  }
}
