import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { EmployeeDashboard } from '@/components/dashboard/EmployeeDashboard';
import { AdminDashboard } from '@/components/dashboard/AdminDashboard';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 lg:p-8"
    >
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">
          Welcome back, {user?.name?.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's what's happening with your {user?.role === 'admin' ? 'team' : 'mission'} today.
        </p>
      </div>

      {user?.role === 'admin' ? <AdminDashboard /> : <EmployeeDashboard />}
    </motion.div>
  );
}
