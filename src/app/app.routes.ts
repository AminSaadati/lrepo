import type { Routes } from '@angular/router';

/**
 * Every route is lazy-loaded so the first paint only ships the shell plus the
 * home page. Detail routes receive their `:slug` through
 * `withComponentInputBinding()`.
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.page').then((m) => m.AboutPage),
  },
  {
    path: 'practices',
    loadComponent: () => import('./pages/practices/practices.page').then((m) => m.PracticesPage),
  },
  {
    path: 'practices/:slug',
    loadComponent: () =>
      import('./pages/practices/practice-detail.page').then((m) => m.PracticeDetailPage),
  },
  {
    path: 'team',
    loadComponent: () => import('./pages/team/team.page').then((m) => m.TeamPage),
  },
  {
    path: 'team/:slug',
    loadComponent: () =>
      import('./pages/team/attorney-detail.page').then((m) => m.AttorneyDetailPage),
  },
  {
    path: 'insights',
    loadComponent: () => import('./pages/insights/insights.page').then((m) => m.InsightsPage),
  },
  {
    path: 'insights/:slug',
    loadComponent: () =>
      import('./pages/insights/insight-detail.page').then((m) => m.InsightDetailPage),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.page').then((m) => m.ContactPage),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.page').then((m) => m.NotFoundPage),
  },
];
