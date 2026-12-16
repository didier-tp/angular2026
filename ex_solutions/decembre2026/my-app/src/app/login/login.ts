import { Component, signal } from '@angular/core';
import { Login, LoginData } from '../common/data/login';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class LoginComponent {
  loginModel = signal<LoginData>(new Login());

  loginForm = form(this.loginModel);

  public message /* :string */ ="";

  public onLogin(){
     this.message = "donnees saisies = " + JSON.stringify(this.loginModel());
  }

}
