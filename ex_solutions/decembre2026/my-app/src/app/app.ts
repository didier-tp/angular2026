import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Basic } from './basic/basic';
import { Footer } from './footer/footer';


@Component({
  imports: [RouterOutlet,Header,Footer,Basic],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-app');
}
