import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatToken'
})
export class FormatTokenPipe implements PipeTransform {

  transform(token: string): string {
    return token.toUpperCase();
  }
}
