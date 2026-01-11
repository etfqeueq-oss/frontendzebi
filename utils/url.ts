import { environment } from '@/environment';

export function buildFunctionUrl(name: string) {
  return `https://${environment.project}.supabase.co/functions/v1/${name}`;
}
