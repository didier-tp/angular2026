import { Component, computed, signal } from '@angular/core';
import { Login, LoginData } from '../common/data/login';
import { form, FormField, minLength, pattern, required } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class LoginComponent {
  loginModel = signal<LoginData>(new Login());

  loginForm = form(this.loginModel , (schemaPath) => {
      required(schemaPath.username, {message: 'username is required'});
      required(schemaPath.password, {message: 'password is required'});
      minLength(schemaPath.password, 3 , {message: 'password length must be at least 3'});
      pattern(schemaPath.username, /^[A-Z,a-z].*/ , {message: 'username must start by alphabetic char'});
   });

   usernameError=computed(()=> this.loginForm.username().errors().map(e=>e.message).join(" "));
   //à afficher coté .html via <span class="text-red-600">{{usernameError()}}</span><br/>
   passwordError=computed(()=> this.loginForm.password().errors().map(e=>e.message).join(" "));

  public message /* :string */ ="";

  public onLogin(){
     this.message = "donnees saisies = " + JSON.stringify(this.loginModel());
  }

}
