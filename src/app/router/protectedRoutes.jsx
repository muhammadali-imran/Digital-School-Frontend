import { dashboardRoutes } from '@features/dashboard/routes'
import { courseRoutes } from '@features/course/routes'
import { classroomRoutes } from '@features/classroom/routes'
import { assignmentRoutes } from '@features/assignment/routes'
import { attendanceRoutes } from '@features/attendance/routes'
import { quizRoutes } from '@features/quiz/routes'
import { libraryRoutes } from '@features/library/routes'
import { paymentRoutes } from '@features/payment/routes'
import { scheduleRoutes } from '@features/schedule/routes'
import { profileRoutes } from '@features/profile/routes'
import { announcementRoutes } from '@features/announcements/routes'
import { admissionsRoutes } from '@features/admissions/routes'
import { financeRoutes } from '@features/finance/routes'
import { hrRoutes } from '@features/hr/routes'
import { reportRoutes } from '@features/reports/routes'
import { settingsRoutes } from '@features/settings/routes'
import { studentRoutes } from '@features/students/routes'
import { usersRoutes } from '@features/users/routes'
import { notificationRoutes } from '@features/notification/routes'
import { parentRoutes } from '@features/parent-portal/routes'

const protectedProfileRoutes = profileRoutes.filter((route) => route.path !== '/onboarding')

export const protectedRoutes = [
  ...dashboardRoutes,
  ...courseRoutes,
  ...classroomRoutes,
  ...assignmentRoutes,
  ...attendanceRoutes,
  ...quizRoutes,
  ...libraryRoutes,
  ...paymentRoutes,
  ...scheduleRoutes,
  ...protectedProfileRoutes,
  ...announcementRoutes,
  ...admissionsRoutes,
  ...financeRoutes,
  ...hrRoutes,
  ...reportRoutes,
  ...settingsRoutes,
  ...studentRoutes,
  ...usersRoutes,
  ...notificationRoutes,
  ...parentRoutes,
]
