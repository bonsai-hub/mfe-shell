import {
  type ApplicationConfig,
  inject,
  provideAppInitializer,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { BhThemeService, provideBonsaiI18n, provideBonsaiTheme } from '@bonsai-hub/design-system';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideBonsaiTheme(),
    provideBonsaiI18n('fr'),
    // Thème sombre bleu, fourni par la lib. Les préférences utilisateur (ADR 0022) viendront plus tard.
    provideAppInitializer(() => {
      const theme = inject(BhThemeService);
      theme.setMode('dark');
      theme.setPalette('blue');
    }),
  ],
};
