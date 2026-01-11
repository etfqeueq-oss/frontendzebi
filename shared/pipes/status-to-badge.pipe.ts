import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusToBadge',
})
export class StatusToBadgePipe implements PipeTransform {
  transform(value?: string): string {
    let badgeClass = '';
    switch (value) {
      case '001':
      case '002':
      case '003':
        badgeClass = 'badge text-bg-success';
        break;
      case '0E1':
      case '0E2':
      case '0E3':
      case '0EX':
        badgeClass = 'badge text-bg-danger';
        break;
      case 'Done':
        badgeClass = 'badge text-bg-secondary';
        break;
      case 'Waiting':
        badgeClass = 'badge text-bg-secondary';
        break;
      default:
        badgeClass = 'badge text-bg-info';
        break;
    }
    return badgeClass;
  }
}
