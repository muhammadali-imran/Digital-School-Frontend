import { lazy } from 'react';

export const notificationRoutes = [
  { path: '/notifications', Component: lazy(() => import('@features/notification/pages/NotificationCenterPage')) },
];
