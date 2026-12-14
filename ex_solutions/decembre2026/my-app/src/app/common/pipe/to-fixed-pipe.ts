import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'toFixed',
})
export class ToFixedPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    let val : number = <number> value;
    let nbFractionDigit : number = <number> args[0] || 2;
    return val.toFixed(nbFractionDigit);
  }
}

/*
Utilisation:
   {{ x | toFixed:3 }} ou {{ x | toFixed:2 }}
*/