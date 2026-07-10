import { lazy } from 'react';

// Mounted at /admin/settings — /settings itself belongs to the
// student-facing profile feature (@features/profile) to avoid a route clash.
export const settingsRoutes = [
  { path: '/admin/settings', Component: lazy(() => import('@features/settings/pages/SettingsPage')) },
];
