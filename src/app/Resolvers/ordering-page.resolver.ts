import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { forkJoin } from 'rxjs';
import { APIconnectionService } from '../Services/apiconnection.service';

export const orderingPageResolver: ResolveFn<any> = (route, state) => {
  const _http = inject(APIconnectionService)
  return forkJoin({
    categories: _http.getCategorys(),
    products: _http.getAllProducts()
  });
};
