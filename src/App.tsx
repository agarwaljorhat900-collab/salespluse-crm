import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ProtectedRoute, PublicOnlyRoute } from './components/auth/ProtectedRoute';
import { CrmLayout } from './components/crm/CrmLayout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { DashboardSkeleton } from './components/ui/Skeleton';
import { ToastContainer } from './components/ui/ToastContainer';
import { NotFoundPage } from './pages/NotFoundPage';
import { ServerErrorPage } from './pages/ServerErrorPage';
import { useThemeStore } from './store/useThemeStore';

const LandingPage = lazy(() =>
  import('./pages/LandingPage').then((m) => ({ default: m.LandingPage }))
);
const LoginPage = lazy(() =>
  import('./pages/auth/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('./pages/auth/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const ForgotPasswordPage = lazy(() =>
  import('./pages/auth/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage }))
);
const ResetPasswordPage = lazy(() =>
  import('./pages/auth/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage }))
);
const OverviewPage = lazy(() =>
  import('./pages/crm/OverviewPage').then((m) => ({ default: m.OverviewPage }))
);
const LeadsPage = lazy(() =>
  import('./pages/crm/LeadsPage').then((m) => ({ default: m.LeadsPage }))
);
const CustomersPage = lazy(() =>
  import('./pages/crm/CustomersPage').then((m) => ({ default: m.CustomersPage }))
);
const PipelinePage = lazy(() =>
  import('./pages/crm/PipelinePage').then((m) => ({ default: m.PipelinePage }))
);
const TasksPage = lazy(() =>
  import('./pages/crm/TasksPage').then((m) => ({ default: m.TasksPage }))
);
const CalendarPage = lazy(() =>
  import('./pages/crm/CalendarPage').then((m) => ({ default: m.CalendarPage }))
);
const WhatsAppPage = lazy(() =>
  import('./pages/crm/WhatsAppPage').then((m) => ({ default: m.WhatsAppPage }))
);
const EmailPage = lazy(() =>
  import('./pages/crm/EmailPage').then((m) => ({ default: m.EmailPage }))
);
const ReportsPage = lazy(() =>
  import('./pages/crm/ReportsPage').then((m) => ({ default: m.ReportsPage }))
);
const AdminPanelPage = lazy(() =>
  import('./pages/crm/AdminPanelPage').then((m) => ({ default: m.AdminPanelPage }))
);
const SettingsPage = lazy(() =>
  import('./pages/crm/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);

const PageLoader = () => (
  <div className="mx-auto max-w-7xl p-6 sm:p-8">
    <DashboardSkeleton />
  </div>
);

export function App() {
  const darkMode = useThemeStore((s) => s.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />

            <Route element={<PublicOnlyRoute />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/500" element={<ServerErrorPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/app" element={<CrmLayout />}>
                <Route index element={<OverviewPage />} />
                <Route path="leads" element={<LeadsPage />} />
                <Route path="customers" element={<CustomersPage />} />
                <Route path="deals" element={<PipelinePage />} />
                <Route path="pipeline" element={<PipelinePage />} />
                <Route path="tasks" element={<TasksPage />} />
                <Route path="calendar" element={<CalendarPage />} />
                <Route path="whatsapp" element={<WhatsAppPage />} />
                <Route path="email" element={<EmailPage />} />
                <Route path="settings" element={<SettingsPage />} />

                <Route element={<ProtectedRoute allowedRoles={['Admin', 'Sales Manager']} />}>
                  <Route path="reports" element={<ReportsPage />} />
                </Route>

                <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
                  <Route path="admin" element={<AdminPanelPage />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        <ToastContainer />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
