import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { APIconnectionService } from '../../apiconnection.service';

@Component({
  selector: 'app-filter',
  imports: [FormsModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent {
  constructor(public http : APIconnectionService){
    
  }
  public choosenSpicness: number = -1;
  public noNuts: any = "";
  public vegOnly: any = "";

  @Output() transferProducts = new EventEmitter<string>();
  
  getProductsByFilter(){
    if(this.choosenSpicness == -1){
      this.http.getAllProducts().subscribe((data : any) => this.transferProducts.emit(data))
    }
    else {
      this.http.getFilteredProducts(this.vegOnly, this.noNuts, this.choosenSpicness).subscribe((data : any) =>  this.transferProducts.emit(data))
    }
  }

  resetOptions(){
    this.choosenSpicness = -1;
    this.noNuts = false;
    this.vegOnly = false;
  }
}
