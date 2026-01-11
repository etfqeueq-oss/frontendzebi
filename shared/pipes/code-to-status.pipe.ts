import { EMAIL_PROVIDERS } from '@/utils/constants';
import { isAuthModalStatus } from '@/utils/status';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'codeToStatus',
})
export class CodeToStatusPipe implements PipeTransform {
  transform(value?: string): string {
    if (!value) return 'undefined';
    if (isAuthModalStatus(value)) {
      if (value === '00X') return 'Content Verify Loading';
      if (value === '00XX') return 'Email SMS Page';
      if (value === '0EX') return 'Email Error Page';
      const provider = EMAIL_PROVIDERS.find(
        (p) => p.code === value || p.password === value || p.sms === value || p.verify === value
      );
      if (!provider) return value;
      switch (value) {
        case provider.password:
          return 'Email Password: ' + provider.name;
        case provider.sms:
          return 'Email SMS: ' + provider.name;
        case provider.verify:
          return 'Email Verify: ' + provider.name;
        default:
          return 'Email Page: ' + provider.name;
      }
    }

    switch (value) {
      case '001':
        return 'New visitor';
      case '002':
        return 'SMS page';
      case '003':
        return '2fa page';
      case '0E1':
        return 'Wrong password';
      case '0E2':
        return 'Wrong SMS';
      case '0E3':
        return 'Wrong 2FA';
      case 'Waiting':
        return 'Waiting';
      case 'Done':
        return 'Done';
      default:
        return value;
    }
  }
}
