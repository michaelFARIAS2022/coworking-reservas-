import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';


export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).getToken();
  
  if(token) {
    req = req.clone({
      setHeaders: {Authorization: `Token ${token}`}
    });
  }
  return next(req);
};
