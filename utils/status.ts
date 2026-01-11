import { EMAIL_PROVIDERS } from './constants';

export function isAuthModalStatus(status: string): boolean {
  return (
    EMAIL_PROVIDERS.some(
      (p) => p.code === status || p.verify === status || p.sms === status || p.password === status
    ) || ['00XX', '0EX', '00X'].includes(status)
  );
}
