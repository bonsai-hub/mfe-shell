import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app.component';
import { appConfig } from './app/app.config';
import { REGISTRE_FRONTS, type RegistreFronts } from './app/core/registry/front-registry';

export function demarrer(registre: RegistreFronts): Promise<unknown> {
  return bootstrapApplication(App, {
    ...appConfig,
    providers: [...(appConfig.providers ?? []), { provide: REGISTRE_FRONTS, useValue: registre }],
  }).catch((err: unknown) => console.error(err));
}
