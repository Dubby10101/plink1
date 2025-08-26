import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Eye, User, Users, Link } from 'lucide-react-native';
import MetricCard from '../../components/admin/MetricCard';
import { useAnalytics } from '../../hooks/useAnalytics';
import { AuthProvider } from '../../contexts/AuthContext';

const AdminDashboardContent = () => {
  const { analytics } = useAnalytics();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>
      <View style={styles.metricsContainer}>
        <MetricCard title="Page Views" value={analytics.profileViews} icon={<Eye size={24} color="#fff" />} />
        <MetricCard title="Sign-ups" value={analytics.totalSessions} icon={<User size={24} color="#fff" />} />
        <MetricCard title="Daily Active Users" value={analytics.dailyViews[analytics.dailyViews.length - 1]?.views || 0} icon={<Users size={24} color="#fff" />} />
        <MetricCard title="Total Links Created" value={analytics.linkAnalytics.length} icon={<Link size={24} color="#fff" />} />
      </View>
    </View>
  );
};

const AdminDashboard = () => {
  return (
    <AuthProvider>
      <AdminDashboardContent />
    </AuthProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  metricsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

export default AdminDashboard;