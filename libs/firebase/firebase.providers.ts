import { FirebaseOptions, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { InjectionToken } from '@angular/core';
import { buildFunctionUrl } from '@/utils/url';

export const FIREBASE_COLLECTION = new InjectionToken<string>('FIREBASE_COLLECTION');

export async function getFirebaseProviders() {
  const { options, collection }: { options: FirebaseOptions; collection: string } = await fetch(
    buildFunctionUrl('app-config')
  ).then((res) => res.json());
  return [
    provideFirebaseApp(() => initializeApp(options)),
    provideFirestore(() => getFirestore()),
    { provide: FIREBASE_COLLECTION, useValue: collection },
  ];
}
