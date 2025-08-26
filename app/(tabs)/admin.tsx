import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStorage } from '@/hooks/useStorage';
import { getAdminDashboardData } from '@/lib/api';
import { Eye, Users, UserPlus, DollarSign, BarChart, Share2, Clock, TrendingUp, TrendingDown, Server, Database, Shield, Download, Sliders, RefreshCw, AlertTriangle, Star } from 'lucide-react-native';
import TabbedSlider from '@/components/TabbedSlider';
import MetricCard from '@/components/admin/MetricCard';
import { withAdminProtection } from '@/lib/withAdminProtection';
type User = {
  name: string;
  email: string;
  country: string;
  joined: string;
  views: string;
  clicks: string;
  social: number;
  tips: string;
  pro: boolean;
};

interface EngagementMetrics {
  profileViews: string;
  linkClicks: string;
  socialClicks: string;
  avgSession: string;
}

interface SystemHealth {
  serverStatus: string;
  database: string;
  apiResponse: string;
  uptime: string;
}

const OverviewScreen = ({ users, metrics }: { users: User[]; metrics: EngagementMetrics }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [activeTimeRange, setActiveTimeRange] = useState('7D');

  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.timeRangeContainer}>
        {['24H', '7D', '30D', '90D'].map((range) => (
          <TouchableOpacity
            key={range}
            style={[styles.timeRangeButton, activeTimeRange === range && styles.activeTimeRangeButton]}
            onPress={() => setActiveTimeRange(range)}
          >
            <Text style={[styles.timeRangeButtonText, activeTimeRange === range && styles.activeTimeRangeButtonText]}>{range}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.metricsGrid}>
        <MetricCard title="Total Users" value={users.length} icon={<Users size={32} color="#FFFFFF" />} color="#007AFF" trend="+2.5%" />
        <MetricCard title="Active Users" value="8.9K" icon={<TrendingUp size={32} color="#FFFFFF" />} color="#34C759" trend="+5.1%" />
        <MetricCard title="New Today" value="156" icon={<UserPlus size={32} color="#FFFFFF" />} color="#FF9500" trend="+11.4%" />
        <MetricCard title="Total Tips" value="$45,678.90" icon={<DollarSign size={32} color="#FFFFFF" />} color="#AF52DE" trend="+8.7%" />
      </View>
      <Text style={styles.sectionTitle}>Engagement Metrics</Text>
      <View style={styles.engagementGrid}>
        <MetricCard title="Profile Views" value={metrics.profileViews} icon={<Eye size={24} color={theme.colors.primary} />} trend="+12.3%" />
        <MetricCard title="Link Clicks" value={metrics.linkClicks} icon={<BarChart size={24} color={theme.colors.success} />} trend="+8.9%" />
        <MetricCard title="Social Clicks" value={metrics.socialClicks} icon={<Share2 size={24} color={theme.colors.accent} />} trend="+15.7%" />
        <MetricCard title="Avg. Session" value={metrics.avgSession} icon={<Clock size={24} color={theme.colors.secondary} />} trend="+3.2%" />
      </View>
      <Text style={styles.sectionTitle}>Performance Indicators</Text>
      <View style={styles.performanceCard}>
        <View style={styles.performanceHeader}>
          <Text style={styles.performanceTitle}>Conversion Rate</Text>
          <TrendingUp size={20} color={theme.colors.success} />
        </View>
        <Text style={styles.performanceValue}>12.8%</Text>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: '12.8%', backgroundColor: theme.colors.success }]} />
        </View>
      </View>
      <View style={styles.performanceCard}>
        <View style={styles.performanceHeader}>
          <Text style={styles.performanceTitle}>Bounce Rate</Text>
          <TrendingDown size={20} color={theme.colors.error} />
        </View>
        <Text style={styles.performanceValue}>32.5%</Text>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: '32.5%', backgroundColor: theme.colors.error }]} />
        </View>
      </View>
    </ScrollView>
  );
};

const UsersScreen = ({ users }: { users: User[] }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [activeFilter, setActiveFilter] = useState('All Users');

  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.filtersContainer}>
        {['All Users', 'Active', 'Pro Users', 'Premium'].map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[styles.filterButton, activeFilter === filter && styles.activeFilterButton]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text style={[styles.filterButtonText, activeFilter === filter && styles.activeFilterButtonText]}>{filter}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.usersHeader}>
        <Text style={styles.sectionTitle}>Users ({users.length})</Text>
        <TouchableOpacity>
          <Download size={20} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      </View>
      {users.map((user, index) => (
        <View key={index} style={styles.userCard}>
          <View style={styles.userHeader}>
            <View>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
              <Text style={styles.userInfo}>{user.country} • Joined {user.joined}</Text>
            </View>
            <View style={styles.userTags}>
              {user.pro && <Star size={16} color={theme.colors.primary} />}
              <View style={styles.onlineIndicator} />
            </View>
          </View>
          <View style={styles.userStats}>
            <View style={styles.userStat}>
              <Text style={styles.userStatValue}>{user.views}</Text>
              <Text style={styles.userStatLabel}>Views</Text>
            </View>
            <View style={styles.userStat}>
              <Text style={styles.userStatValue}>{user.clicks}</Text>
              <Text style={styles.userStatLabel}>Clicks</Text>
            </View>
            <View style={styles.userStat}>
              <Text style={styles.userStatValue}>{user.social}</Text>
              <Text style={styles.userStatLabel}>Social</Text>
            </View>
            <View style={styles.userStat}>
              <Text style={styles.userStatValue}>{user.tips}</Text>
              <Text style={styles.userStatLabel}>Tips</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const SystemScreen = ({ health }: { health: SystemHealth }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>System Health</Text>
        <TouchableOpacity>
          <RefreshCw size={20} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      </View>
      <View style={styles.healthGrid}>
        <MetricCard title="Server Status" value={health.serverStatus} icon={<Server size={24} color={theme.colors.success} />} />
        <MetricCard title="Database" value={health.database} icon={<Database size={24} color={theme.colors.success} />} />
        <MetricCard title="API Response" value={health.apiResponse} icon={<TrendingUp size={24} color={theme.colors.text} />} />
        <MetricCard title="Uptime" value={health.uptime} icon={<Shield size={24} color={theme.colors.text} />} />
      </View>
      <Text style={styles.sectionTitle}>System Metrics</Text>
      <View style={styles.systemMetricsCard}>
        <Text style={styles.metricTitle}>Active Connections</Text>
        <Text style={styles.metricValue}>1,247</Text>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: '80%' }]} />
        </View>
      </View>
      <View style={styles.systemMetricsCard}>
        <Text style={styles.metricTitle}>Error Rate</Text>
        <Text style={styles.metricValue}>0.02%</Text>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: '2%', backgroundColor: theme.colors.error }]} />
        </View>
      </View>
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActionsGrid}>
        <TouchableOpacity style={styles.quickAction}>
          <Sliders size={24} color={theme.colors.primary} />
          <Text style={styles.quickActionText}>System Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAction}>
          <Database size={24} color={theme.colors.primary} />
          <Text style={styles.quickActionText}>Database Backup</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAction}>
          <Download size={24} color={theme.colors.primary} />
          <Text style={styles.quickActionText}>Export Logs</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAction}>
          <Shield size={24} color={theme.colors.primary} />
          <Text style={styles.quickActionText}>Security Audit</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const AdminDashboard = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [users, setUsers] = useStorage<User[]>('admin_users', []);
  const [metrics, setMetrics] = useStorage<EngagementMetrics>('engagement_metrics', {
    profileViews: '0',
    linkClicks: '0',
    socialClicks: '0',
    avgSession: '0m 0s',
  });
  const [health, setHealth] = useStorage<SystemHealth>('system_health', {
    serverStatus: 'Unknown',
    database: 'Unknown',
    apiResponse: 'N/A',
    uptime: 'N/A',
  });

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAdminDashboardData();
      setUsers(data.users);
      setMetrics(data.metrics);
      setHealth(data.health);
    };

    fetchData();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Admin Dashboard</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Sliders size={20} color={theme.colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Download size={20} color={theme.colors.text} />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView>
        <TabbedSlider
          tabs={[
            { id: 'overview', title: 'Overview', content: <OverviewScreen users={users} metrics={metrics} /> },
            { id: 'users', title: 'Users', content: <UsersScreen users={users} /> },
            { id: 'system', title: 'System', content: <SystemScreen health={health} /> },
          ]}
          activeColor={theme.colors.primary}
          inactiveColor={theme.colors.textSecondary}
          backgroundColor={theme.colors.surface}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default withAdminProtection(AdminDashboard);

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: theme.colors.surface,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: 16,
    padding: 8,
    borderRadius: 20,
    backgroundColor: theme.colors.borderLight,
  },
  screenContainer: {
    flex: 1,
    padding: 16,
  },
  timeRangeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  timeRangeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
  },
  activeTimeRangeButton: {
    backgroundColor: theme.colors.primary,
  },
  timeRangeButtonText: {
    color: theme.colors.textSecondary,
    fontWeight: '600',
  },
  activeTimeRangeButtonText: {
    color: '#FFFFFF',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  engagementGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 16,
    marginTop: 24,
  },
  healthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  systemMetricsCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 16,
  },
  metricTitle: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginVertical: 8,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAction: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    width: '48%',
    marginBottom: 16,
  },
  quickActionText: {
    marginTop: 8,
    color: theme.colors.text,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  performanceCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 16,
  },
  performanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  performanceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },
  performanceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  filtersContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    marginRight: 8,
    marginBottom: 8,
  },
  activeFilterButton: {
    backgroundColor: theme.colors.primary,
  },
  filterButtonText: {
    color: theme.colors.textSecondary,
    fontWeight: '600',
  },
  activeFilterButtonText: {
    color: '#FFFFFF',
  },
  usersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  userCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  userEmail: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginVertical: 2,
  },
  userInfo: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  userTags: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlineIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.success,
    marginLeft: 8,
  },
  userStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 12,
  },
  userStat: {
    alignItems: 'center',
  },
  userStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  userStatLabel: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
});