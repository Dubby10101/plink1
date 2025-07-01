import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  TrendingUp, 
  Eye, 
  MousePointer, 
  Users, 
  Calendar, 
  ChartBar as BarChart3, 
  Globe, 
  Share2, 
  ExternalLink, 
  Clock, 
  Target, 
  Zap, 
  TrendingDown,
  MessageCircle,
  Mail,
  Linkedin,
  Send,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Youtube,
  Facebook,
  Github
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';

const { width } = Dimensions.get('window');

interface TimeRange {
  labelKey: string;
  value: string;
  days: number;
}

const getCategoryIcon = (category: string, theme: any) => {
  const iconColor = theme.colors.primary;
  switch (category) {
    case 'social':
      return <Share2 size={16} color={iconColor} strokeWidth={2} />;
    case 'website':
      return <Globe size={16} color={theme.colors.success} strokeWidth={2} />;
    case 'content':
      return <BarChart3 size={16} color={theme.colors.accent} strokeWidth={2} />;
    case 'contact':
      return <Users size={16} color={theme.colors.secondary} strokeWidth={2} />;
    default:
      return <ExternalLink size={16} color={theme.colors.textSecondary} strokeWidth={2} />;
  }
};

const getSocialCategoryIcon = (category: string, theme: any) => {
  switch (category) {
    case 'messaging':
      return <MessageCircle size={16} color={theme.colors.primary} strokeWidth={2} />;
    case 'social':
      return <Share2 size={16} color={theme.colors.accent} strokeWidth={2} />;
    case 'professional':
      return <Linkedin size={16} color={theme.colors.success} strokeWidth={2} />;
    default:
      return <Globe size={16} color={theme.colors.textSecondary} strokeWidth={2} />;
  }
};

const getPlatformIcon = (platform: string, theme: any) => {
  const iconColor = theme.colors.text;
  const iconSize = 16;
  
  switch (platform.toLowerCase()) {
    case 'messages':
    case 'sms':
      return <MessageCircle size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'email':
    case 'mail':
      return <Mail size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'telegram':
      return <Send size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'linkedin':
      return <Linkedin size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'twitter':
    case 'x':
      return <Twitter size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'instagram':
      return <Instagram size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'youtube':
      return <Youtube size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'facebook':
      return <Facebook size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'github':
      return <Github size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'phone':
    case 'call':
      return <Phone size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'website':
    case 'web':
      return <Globe size={iconSize} color={iconColor} strokeWidth={2} />;
    case 'location':
    case 'address':
      return <MapPin size={iconSize} color={iconColor} strokeWidth={2} />;
    default:
      return <ExternalLink size={iconSize} color={iconColor} strokeWidth={2} />;
  }
};

const getTrendIcon = (trend: string, theme: any) => {
  switch (trend) {
    case 'up':
      return <TrendingUp size={14} color={theme.colors.success} strokeWidth={2} />;
    case 'down':
      return <TrendingDown size={14} color={theme.colors.error} strokeWidth={2} />;
    default:
      return <Target size={14} color={theme.colors.textTertiary} strokeWidth={2} />;
  }
};

const formatDuration = (milliseconds: number): string => {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  }
  return `${remainingSeconds}s`;
};

export default function AnalyticsScreen() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('30days');
  const { 
    analytics, 
    getEngagementRate, 
    getTopPerformingLink,
    getTopPerformingSocialPlatform,
    getAverageCTR,
    getClicksByTimeRange,
    getSocialClicksByTimeRange,
    getViewsByTimeRange,
    getSocialPlatformsByCategory
  } = useAnalytics();
  const { theme } = useTheme();
  const { t } = useLanguage();

  const timeRanges: TimeRange[] = [
    { labelKey: 'analytics.7d', value: '7days', days: 7 },
    { labelKey: 'analytics.30d', value: '30days', days: 30 },
    { labelKey: 'analytics.90d', value: '90days', days: 90 },
    { labelKey: 'analytics.all', value: 'all', days: 365 },
  ];

  // Calculate metrics based on selected time range
  const selectedRange = timeRanges.find(range => range.value === selectedTimeRange) || timeRanges[1];
  
  const filteredMetrics = useMemo(() => {
    const clicks = selectedTimeRange === 'all' ? analytics.linkClicks : getClicksByTimeRange(selectedRange.days);
    const socialClicks = selectedTimeRange === 'all' ? analytics.socialClicks : getSocialClicksByTimeRange(selectedRange.days);
    const views = selectedTimeRange === 'all' ? analytics.profileViews : getViewsByTimeRange(selectedRange.days);
    const avgCTR = getAverageCTR();
    
    return {
      clicks,
      socialClicks,
      views,
      avgCTR,
      engagementRate: getEngagementRate(),
    };
  }, [selectedTimeRange, selectedRange.days, analytics, getClicksByTimeRange, getSocialClicksByTimeRange, getViewsByTimeRange, getAverageCTR, getEngagementRate]);

  const topPerformer = getTopPerformingLink();
  const topSocialPlatform = getTopPerformingSocialPlatform();
  const socialPlatformsByCategory = getSocialPlatformsByCategory();

  // Get top countries
  const topCountries = Object.entries(analytics.countries)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  // Calculate bounce rate (simplified - percentage of single-page sessions)
  const bounceRate = analytics.totalSessions > 0 ? 
    Math.max(0, 100 - (analytics.linkClicks / analytics.totalSessions * 100)) : 0;

  const styles = createStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('analytics.title')}</Text>
        <View style={styles.timeRangeContainer}>
          {timeRanges.map((range) => (
            <TouchableOpacity
              key={range.value}
              style={[
                styles.timeRangeButton,
                selectedTimeRange === range.value && styles.timeRangeButtonActive,
              ]}
              onPress={() => setSelectedTimeRange(range.value)}
            >
              <Text
                style={[
                  styles.timeRangeText,
                  selectedTimeRange === range.value && styles.timeRangeTextActive,
                ]}
              >
                {t(range.labelKey)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Overview Cards */}
        <View style={styles.overviewSection}>
          <View style={styles.overviewGrid}>
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.secondary]}
              style={[styles.overviewCard, styles.overviewCardLarge]}
            >
              <View style={styles.overviewCardContent}>
                <View style={styles.overviewCardHeader}>
                  <Eye size={24} color="#FFFFFF" strokeWidth={2} />
                  <Text style={styles.overviewCardValue}>{filteredMetrics.views.toLocaleString()}</Text>
                </View>
                <Text style={styles.overviewCardLabel}>{t('analytics.profileViews')}</Text>
                <View style={styles.overviewCardTrend}>
                  <TrendingUp size={16} color="#FFFFFF" strokeWidth={2} />
                  <Text style={styles.overviewCardTrendText}>
                    {selectedTimeRange === 'all' ? t('analytics.allTime') : t('analytics.vsLastPeriod')}
                  </Text>
                </View>
              </View>
            </LinearGradient>

            <View style={styles.overviewCardSmall}>
              <LinearGradient
                colors={[theme.colors.success, '#28A745']}
                style={styles.overviewCardSmallGradient}
              >
                <MousePointer size={20} color="#FFFFFF" strokeWidth={2} />
                <Text style={styles.overviewCardSmallValue}>{filteredMetrics.clicks}</Text>
                <Text style={styles.overviewCardSmallLabel}>{t('analytics.linkClicks')}</Text>
              </LinearGradient>
            </View>

            <View style={styles.overviewCardSmall}>
              <LinearGradient
                colors={[theme.colors.accent, '#FF8C00']}
                style={styles.overviewCardSmallGradient}
              >
                <Share2 size={20} color="#FFFFFF" strokeWidth={2} />
                <Text style={styles.overviewCardSmallValue}>{filteredMetrics.socialClicks}</Text>
                <Text style={styles.overviewCardSmallLabel}>{t('analytics.socialClicks')}</Text>
              </LinearGradient>
            </View>
          </View>
        </View>

        {/* Top Performers */}
        <View style={styles.topPerformersSection}>
          {/* Top Link Performer */}
          {topPerformer && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('analytics.topLink')}</Text>
              <View style={styles.topPerformerCard}>
                <View style={styles.topPerformerHeader}>
                  <View style={styles.topPerformerIcon}>
                    <Zap size={20} color={theme.colors.accent} strokeWidth={2} />
                  </View>
                  <View style={styles.topPerformerInfo}>
                    <Text style={styles.topPerformerTitle}>{topPerformer.title}</Text>
                    <Text style={styles.topPerformerSubtitle}>{t('analytics.mostClicked')}</Text>
                  </View>
                  <View style={styles.topPerformerStats}>
                    <Text style={styles.topPerformerClicks}>{topPerformer.clicks}</Text>
                    <Text style={styles.topPerformerLabel}>{t('analytics.clicks').toLowerCase()}</Text>
                  </View>
                </View>
                <View style={styles.topPerformerMetrics}>
                  <View style={styles.topPerformerMetric}>
                    <Text style={styles.topPerformerMetricValue}>{topPerformer.views}</Text>
                    <Text style={styles.topPerformerMetricLabel}>{t('analytics.views')}</Text>
                  </View>
                  <View style={styles.topPerformerMetric}>
                    <Text style={styles.topPerformerMetricValue}>{topPerformer.ctr.toFixed(1)}%</Text>
                    <Text style={styles.topPerformerMetricLabel}>{t('analytics.ctr')}</Text>
                  </View>
                  <View style={styles.topPerformerMetric}>
                    <View style={styles.topPerformerTrend}>
                      {getTrendIcon(topPerformer.trend, theme)}
                      <Text style={[
                        styles.topPerformerMetricValue,
                        { color: topPerformer.trend === 'up' ? theme.colors.success : topPerformer.trend === 'down' ? theme.colors.error : theme.colors.textTertiary }
                      ]}>
                        {topPerformer.trendPercentage > 0 ? '+' : ''}{topPerformer.trendPercentage.toFixed(1)}%
                      </Text>
                    </View>
                    <Text style={styles.topPerformerMetricLabel}>{t('analytics.change')}</Text>
                  </View>
                </View>
              </View>
            </View>
          )}

          {/* Top Social Platform Performer */}
          {topSocialPlatform && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('analytics.topSocialPlatform')}</Text>
              <View style={styles.topPerformerCard}>
                <View style={styles.topPerformerHeader}>
                  <View style={styles.topPerformerIcon}>
                    {getPlatformIcon(topSocialPlatform.platform, theme)}
                  </View>
                  <View style={styles.topPerformerInfo}>
                    <Text style={styles.topPerformerTitle}>{topSocialPlatform.platform}</Text>
                    <Text style={styles.topPerformerSubtitle}>{t('analytics.mostClickedSocial')}</Text>
                  </View>
                  <View style={styles.topPerformerStats}>
                    <Text style={styles.topPerformerClicks}>{topSocialPlatform.clicks}</Text>
                    <Text style={styles.topPerformerLabel}>{t('analytics.clicks').toLowerCase()}</Text>
                  </View>
                </View>
                <View style={styles.topPerformerMetrics}>
                  <View style={styles.topPerformerMetric}>
                    <Text style={styles.topPerformerMetricValue}>{topSocialPlatform.category}</Text>
                    <Text style={styles.topPerformerMetricLabel}>{t('analytics.category')}</Text>
                  </View>
                  <View style={styles.topPerformerMetric}>
                    <Text style={styles.topPerformerMetricValue}>
                      {topSocialPlatform.lastClicked ? 
                        new Date(topSocialPlatform.lastClicked).toLocaleDateString() : 
                        t('analytics.never')
                      }
                    </Text>
                    <Text style={styles.topPerformerMetricLabel}>{t('analytics.lastClicked')}</Text>
                  </View>
                  <View style={styles.topPerformerMetric}>
                    <View style={styles.topPerformerTrend}>
                      {getTrendIcon(topSocialPlatform.trend, theme)}
                      <Text style={[
                        styles.topPerformerMetricValue,
                        { color: topSocialPlatform.trend === 'up' ? theme.colors.success : topSocialPlatform.trend === 'down' ? theme.colors.error : theme.colors.textTertiary }
                      ]}>
                        {topSocialPlatform.trendPercentage > 0 ? '+' : ''}{topSocialPlatform.trendPercentage.toFixed(1)}%
                      </Text>
                    </View>
                    <Text style={styles.topPerformerMetricLabel}>{t('analytics.change')}</Text>
                  </View>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Social Platforms by Category */}
        {analytics.socialPlatformAnalytics.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('analytics.socialPlatforms')}</Text>
            
            {Object.entries(socialPlatformsByCategory).map(([category, platforms]) => {
              if (platforms.length === 0) return null;
              
              return (
                <View key={category} style={styles.categorySection}>
                  <View style={styles.categoryHeader}>
                    {getSocialCategoryIcon(category, theme)}
                    <Text style={styles.categoryTitle}>
                      {t(`analytics.${category}Category`)}
                    </Text>
                    <Text style={styles.categoryCount}>
                      {platforms.reduce((sum, p) => sum + p.clicks, 0)} {t('analytics.clicks').toLowerCase()}
                    </Text>
                  </View>
                  
                  <View style={styles.platformsList}>
                    {platforms.map((platform) => (
                      <View key={platform.platform} style={styles.platformItem}>
                        <View style={styles.platformHeader}>
                          <View style={styles.platformTitleRow}>
                            {getPlatformIcon(platform.platform, theme)}
                            <Text style={styles.platformTitle}>{platform.platform}</Text>
                          </View>
                          <View style={styles.platformTrend}>
                            {getTrendIcon(platform.trend, theme)}
                            <Text style={[
                              styles.platformTrendText,
                              { color: platform.trend === 'up' ? theme.colors.success : platform.trend === 'down' ? theme.colors.error : theme.colors.textTertiary }
                            ]}>
                              {platform.trendPercentage > 0 ? '+' : ''}{platform.trendPercentage.toFixed(1)}%
                            </Text>
                          </View>
                        </View>
                        
                        <View style={styles.platformMetrics}>
                          <View style={styles.platformMetric}>
                            <Text style={styles.platformMetricValue}>{platform.clicks}</Text>
                            <Text style={styles.platformMetricLabel}>{t('analytics.clicks')}</Text>
                          </View>
                          <View style={styles.platformMetric}>
                            <Text style={styles.platformMetricValue}>
                              {platform.lastClicked ? 
                                new Date(platform.lastClicked).toLocaleDateString() : 
                                t('analytics.never')
                              }
                            </Text>
                            <Text style={styles.platformMetricLabel}>{t('analytics.lastClicked')}</Text>
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* Link Performance */}
        {analytics.linkAnalytics.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('analytics.linkPerformance')}</Text>
            <View style={styles.performanceList}>
              {analytics.linkAnalytics.slice(0, 10).map((link, index) => (
                <View key={link.id} style={styles.performanceItem}>
                  <View style={styles.performanceRank}>
                    <Text style={styles.performanceRankText}>{index + 1}</Text>
                  </View>
                  
                  <View style={styles.performanceContent}>
                    <View style={styles.performanceHeader}>
                      <View style={styles.performanceTitleRow}>
                        {getCategoryIcon(link.category, theme)}
                        <Text style={styles.performanceTitle}>{link.title}</Text>
                      </View>
                      <View style={styles.performanceTrend}>
                        {getTrendIcon(link.trend, theme)}
                        <Text style={[
                          styles.performanceTrendText,
                          { color: link.trend === 'up' ? theme.colors.success : link.trend === 'down' ? theme.colors.error : theme.colors.textTertiary }
                        ]}>
                          {link.trendPercentage > 0 ? '+' : ''}{link.trendPercentage.toFixed(1)}%
                        </Text>
                      </View>
                    </View>
                    
                    <View style={styles.performanceMetrics}>
                      <View style={styles.performanceMetric}>
                        <Text style={styles.performanceMetricValue}>{link.clicks}</Text>
                        <Text style={styles.performanceMetricLabel}>{t('analytics.clicks')}</Text>
                      </View>
                      <View style={styles.performanceMetric}>
                        <Text style={styles.performanceMetricValue}>{link.views}</Text>
                        <Text style={styles.performanceMetricLabel}>{t('analytics.views')}</Text>
                      </View>
                      <View style={styles.performanceMetric}>
                        <Text style={styles.performanceMetricValue}>{link.ctr.toFixed(1)}%</Text>
                        <Text style={styles.performanceMetricLabel}>{t('analytics.ctr')}</Text>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Quick Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('analytics.quickStats')}</Text>
          <View style={styles.quickStatsGrid}>
            <View style={styles.quickStatCard}>
              <Clock size={20} color={theme.colors.primary} strokeWidth={2} />
              <Text style={styles.quickStatValue}>
                {formatDuration(analytics.averageSessionDuration)}
              </Text>
              <Text style={styles.quickStatLabel}>{t('analytics.avgTime')}</Text>
            </View>
            <View style={styles.quickStatCard}>
              <Users size={20} color={theme.colors.success} strokeWidth={2} />
              <Text style={styles.quickStatValue}>{(100 - bounceRate).toFixed(0)}%</Text>
              <Text style={styles.quickStatLabel}>{t('analytics.returnVisitors')}</Text>
            </View>
            <View style={styles.quickStatCard}>
              <Globe size={20} color={theme.colors.accent} strokeWidth={2} />
              <Text style={styles.quickStatValue}>{Object.keys(analytics.countries).length}</Text>
              <Text style={styles.quickStatLabel}>{t('analytics.countries')}</Text>
            </View>
            <View style={styles.quickStatCard}>
              <Calendar size={20} color={theme.colors.secondary} strokeWidth={2} />
              <Text style={styles.quickStatValue}>{analytics.totalSessions}</Text>
              <Text style={styles.quickStatLabel}>{t('analytics.totalSessions')}</Text>
            </View>
          </View>
        </View>

        {/* Device Types */}
        {analytics.totalSessions > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('analytics.deviceTypes')}</Text>
            <View style={styles.deviceStatsContainer}>
              {Object.entries(analytics.deviceTypes).map(([device, count]) => {
                const percentage = (count / analytics.totalSessions * 100).toFixed(1);
                return (
                  <View key={device} style={styles.deviceStatItem}>
                    <Text style={styles.deviceStatLabel}>
                      {device.charAt(0).toUpperCase() + device.slice(1)}
                    </Text>
                    <View style={styles.deviceStatBar}>
                      <View 
                        style={[
                          styles.deviceStatFill, 
                          { 
                            width: `${percentage}%`,
                            backgroundColor: device === 'mobile' ? theme.colors.primary : 
                                           device === 'desktop' ? theme.colors.success : theme.colors.accent
                          }
                        ]} 
                      />
                    </View>
                    <Text style={styles.deviceStatValue}>{percentage}%</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Top Countries */}
        {topCountries.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('analytics.topCountries')}</Text>
            <View style={styles.countriesContainer}>
              {topCountries.map(([country, count]) => {
                const percentage = (count / analytics.totalSessions * 100).toFixed(1);
                return (
                  <View key={country} style={styles.countryItem}>
                    <Text style={styles.countryName}>{country}</Text>
                    <Text style={styles.countryPercentage}>{percentage}%</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    marginBottom: 16,
  },
  timeRangeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  timeRangeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  timeRangeButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  timeRangeText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
  timeRangeTextActive: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  overviewSection: {
    padding: 16,
  },
  overviewGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  overviewCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  overviewCardLarge: {
    flex: 2,
    minHeight: 140,
  },
  overviewCardContent: {
    padding: 20,
    flex: 1,
    justifyContent: 'space-between',
  },
  overviewCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overviewCardValue: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  overviewCardLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
    opacity: 0.9,
    marginVertical: 8,
  },
  overviewCardTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  overviewCardTrendText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
    opacity: 0.9,
  },
  overviewCardSmall: {
    flex: 1,
  },
  overviewCardSmallGradient: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 140,
    gap: 8,
  },
  overviewCardSmallValue: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  overviewCardSmallLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
  },
  topPerformersSection: {
    gap: 16,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    marginBottom: 16,
  },
  topPerformerCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  topPerformerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  topPerformerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  topPerformerInfo: {
    flex: 1,
  },
  topPerformerTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  topPerformerSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
  },
  topPerformerStats: {
    alignItems: 'flex-end',
  },
  topPerformerClicks: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: theme.colors.primary,
  },
  topPerformerLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
  topPerformerMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  topPerformerMetric: {
    alignItems: 'center',
  },
  topPerformerMetricValue: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  topPerformerMetricLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
  topPerformerTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  categorySection: {
    marginBottom: 20,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  categoryTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
    marginLeft: 8,
    flex: 1,
  },
  categoryCount: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
  platformsList: {
    gap: 8,
  },
  platformItem: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  platformHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  platformTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  platformTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
  },
  platformTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  platformTrendText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
  },
  platformMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  platformMetric: {
    alignItems: 'center',
  },
  platformMetricValue: {
    fontSize: 14,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  platformMetricLabel: {
    fontSize: 11,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
  performanceList: {
    gap: 12,
  },
  performanceItem: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  performanceRank: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  performanceRankText: {
    fontSize: 14,
    fontFamily: 'Inter-Bold',
    color: theme.colors.textSecondary,
  },
  performanceContent: {
    flex: 1,
  },
  performanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  performanceTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  performanceTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
  },
  performanceTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  performanceTrendText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
  },
  performanceMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  performanceMetric: {
    alignItems: 'center',
  },
  performanceMetricValue: {
    fontSize: 14,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  performanceMetricLabel: {
    fontSize: 11,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
  quickStatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickStatCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: (width - 56) / 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  quickStatValue: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    marginVertical: 8,
  },
  quickStatLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  deviceStatsContainer: {
    gap: 12,
  },
  deviceStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  deviceStatLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.text,
    width: 80,
  },
  deviceStatBar: {
    flex: 1,
    height: 8,
    backgroundColor: theme.colors.borderLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  deviceStatFill: {
    height: '100%',
    borderRadius: 4,
  },
  deviceStatValue: {
    fontSize: 14,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    width: 50,
    textAlign: 'right',
  },
  countriesContainer: {
    gap: 8,
  },
  countryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  countryName: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.text,
  },
  countryPercentage: {
    fontSize: 14,
    fontFamily: 'Inter-Bold',
    color: theme.colors.primary,
  },
});