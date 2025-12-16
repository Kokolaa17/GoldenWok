import { ResolveFn } from '@angular/router';
import { UserInfo } from '../Interfaces/user-info';
import { APIconnectionService } from '../Services/apiconnection.service';
import { inject } from '@angular/core';

export const userInfoResolver: ResolveFn<UserInfo> = (route, state) => {
  const _http : APIconnectionService = inject(APIconnectionService)
  return _http.getUserPage();
};
