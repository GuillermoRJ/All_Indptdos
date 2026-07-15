import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'avatarpipe'
})
export class AvatarpipePipe implements PipeTransform {

  transform(value: string): string {
    return value[0];
  }

}
