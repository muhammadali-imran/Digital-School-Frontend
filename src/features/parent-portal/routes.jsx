import { lazy } from 'react';

export const parentRoutes = [
  { path: '/parents/children', Component: lazy(() => import('@features/parent-portal/pages/ChildrenListPage')) },
  { path: '/parents/link', Component: lazy(() => import('@features/parent-portal/pages/LinkStudentPage')) },
];
