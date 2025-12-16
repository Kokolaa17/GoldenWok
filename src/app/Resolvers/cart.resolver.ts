import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { APIconnectionService } from '../Services/apiconnection.service';

export const cartResolver: ResolveFn<any> = (route, state) => {
  const _http = inject(APIconnectionService)
  return _http.getCart();
};
