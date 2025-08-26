import { mockUsers, mockSignups } from './mock-data';

export const getAdminDashboardData = async () => {
  // Check if data exists in localStorage
  const storedUsers = localStorage.getItem('admin_users');
  const storedMetrics = localStorage.getItem('engagement_metrics');
  const storedHealth = localStorage.getItem('system_health');

  if (storedUsers && storedMetrics && storedHealth) {
    return {
      users: JSON.parse(storedUsers),
      metrics: JSON.parse(storedMetrics),
      health: JSON.parse(storedHealth),
    };
  }

  // If not, seed localStorage with mock data
  const health = {
    serverStatus: 'Healthy',
    database: 'Healthy',
    apiResponse: '120ms',
    uptime: '99.99%',
  };

  const metrics = {
    profileViews: '19.1K',
    linkClicks: '3.6K',
    socialClicks: '800',
    avgSession: '5m 15s',
  };

  localStorage.setItem('admin_users', JSON.stringify(mockUsers));
  localStorage.setItem('engagement_metrics', JSON.stringify(metrics));
  localStorage.setItem('system_health', JSON.stringify(health));

  return {
    users: mockUsers,
    metrics,
    health,
  };
};