import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';

/**
 * Application providers.
 *
 * `withComponentInputBinding()` lets detail pages read their `:slug` route
 * parameter as a signal input; `withInMemoryScrolling` restores the top position
 * on navigation; `withViewTransitions` enables the cross-fade defined in
 * `_base.scss`.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      withViewTransitions(),
    ),
  ],
};
