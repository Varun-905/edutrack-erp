import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import LoginPage from "./pages/LoginPage";

// ── Lazy page imports ────────────────────────────────────────────────────────
const StudentDashboard = lazy(() => import("./pages/student/StudentDashboard"));
const StudentAttendance = lazy(
  () => import("./pages/student/StudentAttendance"),
);
const StudentRegister = lazy(() => import("./pages/student/StudentRegister"));
const StudentFees = lazy(() => import("./pages/student/StudentFees"));
const StudentProfile = lazy(() => import("./pages/student/StudentProfile"));
const StudentEvents = lazy(() => import("./pages/student/StudentEvents"));
const StudentFeedback = lazy(() => import("./pages/student/StudentFeedback"));
const StudentCalendar = lazy(() => import("./pages/student/StudentCalendar"));
const StudentBacklogs = lazy(() => import("./pages/student/StudentBacklogs"));
const StudentAssignments = lazy(
  () => import("./pages/student/StudentAssignments"),
);

const FacultyDashboard = lazy(() => import("./pages/faculty/FacultyDashboard"));
const FacultyAttendance = lazy(
  () => import("./pages/faculty/FacultyAttendance"),
);
const FacultyMarks = lazy(() => import("./pages/faculty/FacultyMarks"));
const FacultyAnalytics = lazy(() => import("./pages/faculty/FacultyAnalytics"));
const FacultyAiInsights = lazy(
  () => import("./pages/faculty/FacultyAiInsights"),
);
const FacultyProfile = lazy(() => import("./pages/faculty/FacultyProfile"));

const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminStudents = lazy(() => import("./pages/admin/AdminStudents"));
const AdminFaculty = lazy(() => import("./pages/admin/AdminFaculty"));
const AdminSubjects = lazy(() => import("./pages/admin/AdminSubjects"));
const AdminClasses = lazy(() => import("./pages/admin/AdminClasses"));
const AdminReports = lazy(() => import("./pages/admin/AdminReports"));
const AdminEvents = lazy(() => import("./pages/admin/AdminEvents"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings"));

function PageLoader() {
  return (
    <div
      className="flex-1 flex items-center justify-center min-h-[60vh]"
      data-ocid="page.loading_state"
    >
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function SuspenseRoute({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

function isAuthenticated(): boolean {
  return !!sessionStorage.getItem("erpAuth");
}

// ── Root route ───────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// ── Login route ──────────────────────────────────────────────────────────────
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

// ── Index redirect ──────────────────────────────────────────────────────────
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/login" });
  },
  component: () => null,
});

// ── Student routes ───────────────────────────────────────────────────────────
const studentLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/student",
  beforeLoad: () => {
    if (!isAuthenticated()) throw redirect({ to: "/login" });
  },
  component: Layout,
});

const studentIndexRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/",
  component: () => (
    <SuspenseRoute>
      <StudentDashboard />
    </SuspenseRoute>
  ),
});

const studentAttendanceRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/attendance",
  component: () => (
    <SuspenseRoute>
      <StudentAttendance />
    </SuspenseRoute>
  ),
});

const studentRegisterRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/register",
  component: () => (
    <SuspenseRoute>
      <StudentRegister />
    </SuspenseRoute>
  ),
});

const studentFeesRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/fees",
  component: () => (
    <SuspenseRoute>
      <StudentFees />
    </SuspenseRoute>
  ),
});

const studentProfileRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/profile",
  component: () => (
    <SuspenseRoute>
      <StudentProfile />
    </SuspenseRoute>
  ),
});

const studentEventsRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/events",
  component: () => (
    <SuspenseRoute>
      <StudentEvents />
    </SuspenseRoute>
  ),
});

const studentFeedbackRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/feedback",
  component: () => (
    <SuspenseRoute>
      <StudentFeedback />
    </SuspenseRoute>
  ),
});

const studentCalendarRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/calendar",
  component: () => (
    <SuspenseRoute>
      <StudentCalendar />
    </SuspenseRoute>
  ),
});

const studentBacklogsRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/backlogs",
  component: () => (
    <SuspenseRoute>
      <StudentBacklogs />
    </SuspenseRoute>
  ),
});

const studentAssignmentsRoute = createRoute({
  getParentRoute: () => studentLayoutRoute,
  path: "/assignments",
  component: () => (
    <SuspenseRoute>
      <StudentAssignments />
    </SuspenseRoute>
  ),
});

// ── Faculty routes ───────────────────────────────────────────────────────────
const facultyLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faculty",
  beforeLoad: () => {
    if (!isAuthenticated()) throw redirect({ to: "/login" });
  },
  component: Layout,
});

const facultyIndexRoute = createRoute({
  getParentRoute: () => facultyLayoutRoute,
  path: "/",
  component: () => (
    <SuspenseRoute>
      <FacultyDashboard />
    </SuspenseRoute>
  ),
});

const facultyAttendanceRoute = createRoute({
  getParentRoute: () => facultyLayoutRoute,
  path: "/attendance",
  component: () => (
    <SuspenseRoute>
      <FacultyAttendance />
    </SuspenseRoute>
  ),
});

const facultyMarksRoute = createRoute({
  getParentRoute: () => facultyLayoutRoute,
  path: "/marks",
  component: () => (
    <SuspenseRoute>
      <FacultyMarks />
    </SuspenseRoute>
  ),
});

const facultyAnalyticsRoute = createRoute({
  getParentRoute: () => facultyLayoutRoute,
  path: "/analytics",
  component: () => (
    <SuspenseRoute>
      <FacultyAnalytics />
    </SuspenseRoute>
  ),
});

const facultyAiInsightsRoute = createRoute({
  getParentRoute: () => facultyLayoutRoute,
  path: "/ai-insights",
  component: () => (
    <SuspenseRoute>
      <FacultyAiInsights />
    </SuspenseRoute>
  ),
});

const facultyProfileRoute = createRoute({
  getParentRoute: () => facultyLayoutRoute,
  path: "/profile",
  component: () => (
    <SuspenseRoute>
      <FacultyProfile />
    </SuspenseRoute>
  ),
});

// ── Admin routes ─────────────────────────────────────────────────────────────
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  beforeLoad: () => {
    if (!isAuthenticated()) throw redirect({ to: "/login" });
  },
  component: Layout,
});

const adminIndexRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/",
  component: () => (
    <SuspenseRoute>
      <AdminDashboard />
    </SuspenseRoute>
  ),
});

const adminStudentsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/students",
  component: () => (
    <SuspenseRoute>
      <AdminStudents />
    </SuspenseRoute>
  ),
});

const adminFacultyRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/faculty",
  component: () => (
    <SuspenseRoute>
      <AdminFaculty />
    </SuspenseRoute>
  ),
});

const adminSubjectsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/subjects",
  component: () => (
    <SuspenseRoute>
      <AdminSubjects />
    </SuspenseRoute>
  ),
});

const adminClassesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/classes",
  component: () => (
    <SuspenseRoute>
      <AdminClasses />
    </SuspenseRoute>
  ),
});

const adminReportsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/reports",
  component: () => (
    <SuspenseRoute>
      <AdminReports />
    </SuspenseRoute>
  ),
});

const adminEventsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/events",
  component: () => (
    <SuspenseRoute>
      <AdminEvents />
    </SuspenseRoute>
  ),
});

const adminSettingsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/settings",
  component: () => (
    <SuspenseRoute>
      <AdminSettings />
    </SuspenseRoute>
  ),
});

// ── Router ───────────────────────────────────────────────────────────────────
const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  studentLayoutRoute.addChildren([
    studentIndexRoute,
    studentAttendanceRoute,
    studentRegisterRoute,
    studentFeesRoute,
    studentProfileRoute,
    studentEventsRoute,
    studentFeedbackRoute,
    studentCalendarRoute,
    studentBacklogsRoute,
    studentAssignmentsRoute,
  ]),
  facultyLayoutRoute.addChildren([
    facultyIndexRoute,
    facultyAttendanceRoute,
    facultyMarksRoute,
    facultyAnalyticsRoute,
    facultyAiInsightsRoute,
    facultyProfileRoute,
  ]),
  adminLayoutRoute.addChildren([
    adminIndexRoute,
    adminStudentsRoute,
    adminFacultyRoute,
    adminSubjectsRoute,
    adminClassesRoute,
    adminReportsRoute,
    adminEventsRoute,
    adminSettingsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
