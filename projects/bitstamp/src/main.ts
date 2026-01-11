import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { getFirebaseProviders } from '@/libs/firebase/firebase.providers';
import { mergeApplicationConfig } from '@angular/core';
import { getModalsProviders } from '@/libs/modals/modals.providers';
import 'iconify-icon';
getFirebaseProviders()
  .then((providers) =>
    bootstrapApplication(
      App,
      mergeApplicationConfig(appConfig, { providers }, { providers: getModalsProviders() })
    )
  )
  .catch((err) => console.error(err));
