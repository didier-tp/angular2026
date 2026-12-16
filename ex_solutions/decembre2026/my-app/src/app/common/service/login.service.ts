import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { LoginData, LoginResponse } from '../data/login';
import { Observable } from 'rxjs';

@Service()
export class LoginService {
     private _http = inject(HttpClient);
     private _baseUrl = "tp/standalone-login-api/v1"

     postLogin$(login: LoginData):Observable<LoginResponse>{
        let url = this._baseUrl + "/public/auth";
        console.log("url = " + url);
        return this._http.post<LoginResponse>(url,login);
                /*   .pipe(
                     tap((loginResponse)=>{})
                   );*/
     }
}
