import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'content',
    loadComponent: () => import('./pages/content/content').then((m) => m.Content),
    children: [
      {
        path: 'videos',
        loadComponent: () => import('./pages/content/videos/videos').then((m) => m.Videos),
        children: [
          {
            path: 'shorts',
            loadComponent: () => import('./pages/content/videos/shorts/shorts').then((m) => m.Shorts),
          },
          {
            path: 'long-form',
            loadComponent: () => import('./pages/content/videos/long-form/long-form').then((m) => m.LongForm),
          },
        ]
      },
      {
        path: 'playlists',
        loadComponent: () => import('./pages/content/playlists/playlists').then((m) => m.Playlists),
      },
      {
        path: 'posts',
        loadComponent: () => import('./pages/content/posts/posts').then((m) => m.Posts),
      }
    ]
  },
  {
    path: 'analytics',
    loadComponent: () => import('./pages/analytics/analytics').then((m) => m.Analytics),
  },
  {
    path: 'comments',
    loadComponent: () => import('./pages/comments/comments').then((m) => m.Comments),
  },
];
