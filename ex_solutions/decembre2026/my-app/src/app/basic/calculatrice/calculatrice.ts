import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-calculatrice',
  styleUrl: './calculatrice.css',
  templateUrl: './calculatrice.html',
})
export class Calculatrice {

  a: number = 0;
  b: number = 0;
  res: number = 0;

 montrerHisto : boolean = true;
historiqueCalculs :string[] = [];

  onCalculer(op: string) {
    switch (op) {
      case "+":
        this.res = Number(this.a) + Number(this.b); break;
      case "-":
        this.res = this.a - this.b; break;
      case "*":
        this.res = this.a * this.b; break;
      default:
        this.res = 0;
    }
    this.historiqueCalculs.push(`${this.a} ${op} ${this.b} = ${this.res}`)
  }
  //coordonnées relatives de la souris qui survole une div
  x: number = 0;
  y: number = 0;
  onMouseMove(evt: MouseEvent) {
    let currentDiv: HTMLElement = <HTMLElement>evt.target;
    this.x = evt.pageX - currentDiv.offsetLeft;
    this.y = evt.pageY - currentDiv.offsetTop;
  }

  onMouseLeave(evt: MouseEvent) {
    this.x = 0; this.y = 0;
  }

}
