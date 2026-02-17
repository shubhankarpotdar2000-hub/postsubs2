import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SpinnerauthService } from 'src/app/services/spinnerauth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private _spinner : SpinnerauthService
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
      this._spinner.spinnerstatusSub$.next(true)
    const modifyreq = request.clone({
      setHeaders: {
        "Auth": 'jwt token from local storage'
      }
    })
    
    
    
    
    return next.handle(request).pipe(
      finalize(()=>{
        this._spinner.spinnerstatusSub$.next(false)
      })
    )
  }
}
