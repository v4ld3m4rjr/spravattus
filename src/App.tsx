import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './modules/auth/AuthProvider';
import LoginPage from './modules/auth/LoginPage';
import RegisterPage from './modules/auth/RegisterPage';
import DailyLogForm from './modules/daily-log/DailyLogForm';
import DashboardCharts from './modules/dashboard/DashboardCharts';
import AssessmentList from './modules/assessments/AssessmentList';
import { LogOut } from 'lucide-react';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
};

const AuthenticatedLayout = ({ children }: { children: React.ReactNode }) => {
  const { signOut, user } = useAuth();

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <header className="border-b border-[var(--border-color)] bg-[var(--color-bg-secondary)]/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="font-bold text-xl tracking-tight">
              <span className="text-[var(--color-accent)]">Synthon</span>IA
            </div>
            <nav className="hidden md:flex gap-6">
              <Link to="/" className="text-[var(--color-text-secondary)] hover:text-white transition-colors">Daily Check-in</Link>
              <Link to="/dashboard" className="text-[var(--color-text-secondary)] hover:text-white transition-colors">Dashboard</Link>
              <Link to="/assessments" className="text-[var(--color-text-secondary)] hover:text-white transition-colors">Clinical Tools</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[var(--color-text-secondary)] hidden md:block">{user?.email}</span>
            <button
              onClick={signOut}
              className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded-full transition-colors text-[var(--color-text-muted)] hover:text-[var(--color-danger)]"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>
      <main className="container py-6">
        {children}
      </main>
    </div>
  );
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={
        <ProtectedRoute>
          <AuthenticatedLayout>
            <DailyLogForm />
          </AuthenticatedLayout>
        </ProtectedRoute>
      } />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <AuthenticatedLayout>
            <DashboardCharts />
          </AuthenticatedLayout>
        </ProtectedRoute>
      } />
      <Route path="/assessments" element={
        <ProtectedRoute>
          <AuthenticatedLayout>
            <AssessmentList />
          </AuthenticatedLayout>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
