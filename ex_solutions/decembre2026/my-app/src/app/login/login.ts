import { Component, computed, inject, signal } from '@angular/core';
import { Login, LoginData, LoginResponse } from '../common/data/login';
import { form, FormField, minLength, pattern, required } from '@angular/forms/signals';
import { LoginService } from '../common/service/login.service';

@Component({
  imports: [FormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class LoginComponent {
  loginModel = signal<LoginData>(new Login("admin1","pwd1","super_user"));
  //(admin1,pwd1)--> sucessful login
  //(admin1,abcd)--> login failed
  loginForm = form(this.loginModel , (schemaPath) => {
      required(schemaPath.username, {message: 'username is required'});
      required(schemaPath.password, {message: 'password is required'});
      minLength(schemaPath.password, 3 , {message: 'password length must be at least 3'});
      pattern(schemaPath.username, /^[A-Z,a-z].*/ , {message: 'username must start by alphabetic char'});
   });

   usernameError=computed(()=> this.loginForm.username().errors().map(e=>e.message).join(" "));
   //à afficher coté .html via <span class="text-red-600">{{usernameError()}}</span><br/>
   passwordError=computed(()=> this.loginForm.password().errors().map(e=>e.message).join(" "));

  public message =signal("");

  loginService = inject(LoginService);

  //Rappel : (admin1,pwd1)--> sucessful login
  public onLogin(){
     //this.message = "donnees saisies = " + JSON.stringify(this.loginModel());
     this.loginService.postLogin$(this.loginModel()).subscribe(
      {
        next: (loginReponse:LoginResponse)=>{
          this.message.set(loginReponse.message); // à afficher via {{message()}}
          if(loginReponse.status){
            sessionStorage.setItem("access_token",loginReponse.token??"");
          }else{
            sessionStorage.setItem("access_token","");
          }
        },
        error: (err)=>{console.log(err);}
      }
     );
  }

}
