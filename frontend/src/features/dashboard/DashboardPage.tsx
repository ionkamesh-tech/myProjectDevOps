import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '@/store/authStore';
import api from '@/api/client';

interface Stats {
  totalUsers: number;
  activeToday: number;
  revenue: number;
}

export default function DashboardPage() {
  const { user } = useAuthStore();

  const { data: stats, isLoading } = useQuery<Stats>({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const res = await api.get('/dashboard/stats');
      return res.data;
    },
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Good morning, {user?.name} 👋
        </h1>
        <p className="text-gray-500 mt-1">Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <StatCard
          label="Total Users"
          value={stats?.totalUsers ?? 0}
          loading={isLoading}
          color="blue"
        />
        <StatCard
          label="Active Today"
          value={stats?.activeToday ?? 0}
          loading={isLoading}
          color="green"
        />
        <StatCard
          label="Revenue"
          value={`$${(stats?.revenue ?? 0).toLocaleString()}`}
          loading={isLoading}
          color="purple"
        />
      </div>

      {/* Placeholder content */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <p className="text-gray-400 text-sm">No recent activity to show.</p>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  loading,
  color,
}: {
  label: string;
  value: string | number;
  loading: boolean;
  color: 'blue' | 'green' | 'purple';
}) {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    purple: 'bg-purple-50 text-purple-700',
  };

  return (
    <div className="card">
      <p className="text-sm font-medium text-gray-500 mb-1">{label}</p>
      {loading ? (
        <div className="h-8 bg-gray-100 rounded animate-pulse w-24" />
      ) : (
        <p className={`text-2xl font-bold ${colorMap[color]}`}>{value}</p>
      )}
    </div>
  );
}
