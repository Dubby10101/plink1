import { useState, useCallback, useEffect } from 'react';
import { useStorage } from './useStorage';
import { useAuth } from './useAuth';

interface LinkAnalytics {
  id: string;
  title: string;
  clicks: number;
  views: number;
  ctr: number;
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
  category: 'social' | 'website' | 'content' | 'contact';
  lastClicked?: string;
}

interface SocialPlatformAnalytics {
  platform: string;
  clicks: number;
  lastClicked?: string;
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
  category: 'messaging' | 'social' | 'professional' | 'other';
}

interface DailyView {
  date: string;
  views: number;
  clicks: number;
  socialClicks: number;
}

interface AnalyticsData {
  profileViews: number;
  linkClicks: number;
  socialClicks: number;
  lastUpdated: string;
  dailyViews: DailyView[];
  linkAnalytics: LinkAnalytics[];
  socialPlatformAnalytics: SocialPlatformAnalytics[];
  deviceTypes: { mobile: number; desktop: number; tablet: number };
  countries: { [key: string]: number };
  referrers: { [key: string]: number };
  totalSessions: number;
  averageSessionDuration: number;
  bounceRate: number;
}

// Sample data to demonstrate the analytics features
const sampleAnalytics: AnalyticsData = {
  profileViews: 2847,
  linkClicks: 1010,
  socialClicks: 456,
  lastUpdated: new Date().toISOString(),
  dailyViews: [
    { date: '2024-01-01', views: 45, clicks: 12, socialClicks: 8 },
    { date: '2024-01-02', views: 52, clicks: 18, socialClicks: 12 },
    { date: '2024-01-03', views: 38, clicks: 15, socialClicks: 6 },
    { date: '2024-01-04', views: 67, clicks: 22, socialClicks: 14 },
    { date: '2024-01-05', views: 71, clicks: 28, socialClicks: 18 },
    { date: '2024-01-06', views: 59, clicks: 19, socialClicks: 11 },
    { date: '2024-01-07', views: 83, clicks: 31, socialClicks: 20 },
  ],
  linkAnalytics: [
    {
      id: '1',
      title: 'My Website',
      clicks: 342,
      views: 1250,
      ctr: 27.4,
      trend: 'up',
      trendPercentage: 12.5,
      category: 'website',
      lastClicked: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    },
    {
      id: '2',
      title: 'Latest Project',
      clicks: 289,
      views: 980,
      ctr: 29.5,
      trend: 'up',
      trendPercentage: 8.3,
      category: 'content',
      lastClicked: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    },
    {
      id: '3',
      title: 'Photography Portfolio',
      clicks: 156,
      views: 720,
      ctr: 21.7,
      trend: 'down',
      trendPercentage: -3.2,
      category: 'content',
      lastClicked: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    },
    {
      id: '4',
      title: 'Contact Me',
      clicks: 134,
      views: 560,
      ctr: 23.9,
      trend: 'up',
      trendPercentage: 15.7,
      category: 'contact',
      lastClicked: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
    },
    {
      id: '5',
      title: 'My Music Playlist',
      clicks: 89,
      views: 450,
      ctr: 19.8,
      trend: 'stable',
      trendPercentage: 0.5,
      category: 'content',
      lastClicked: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
    },
  ],
  socialPlatformAnalytics: [
    {
      platform: 'Messages',
      clicks: 89,
      lastClicked: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
      trend: 'up',
      trendPercentage: 15.2,
      category: 'messaging',
    },
    {
      platform: 'Email',
      clicks: 76,
      lastClicked: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
      trend: 'up',
      trendPercentage: 8.7,
      category: 'messaging',
    },
    {
      platform: 'LinkedIn',
      clicks: 64,
      lastClicked: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      trend: 'up',
      trendPercentage: 22.1,
      category: 'professional',
    },
    {
      platform: 'Telegram',
      clicks: 52,
      lastClicked: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
      trend: 'stable',
      trendPercentage: 2.3,
      category: 'messaging',
    },
    {
      platform: 'Instagram',
      clicks: 48,
      lastClicked: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
      trend: 'down',
      trendPercentage: -5.4,
      category: 'social',
    },
    {
      platform: 'Twitter',
      clicks: 43,
      lastClicked: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(), // 7 hours ago
      trend: 'up',
      trendPercentage: 12.8,
      category: 'social',
    },
    {
      platform: 'YouTube',
      clicks: 38,
      lastClicked: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      trend: 'stable',
      trendPercentage: 1.2,
      category: 'social',
    },
    {
      platform: 'Facebook',
      clicks: 26,
      lastClicked: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      trend: 'down',
      trendPercentage: -8.9,
      category: 'social',
    },
  ],
  deviceTypes: {
    mobile: 1890,
    desktop: 687,
    tablet: 270,
  },
  countries: {
    'United States': 998,
    'United Kingdom': 512,
    'Canada': 341,
    'Australia': 285,
    'Germany': 228,
    'France': 199,
    'Netherlands': 156,
    'Sweden': 128,
  },
  referrers: {
    'Direct': 1245,
    'Google': 892,
    'Twitter': 234,
    'LinkedIn': 187,
    'Facebook': 156,
    'Instagram': 133,
  },
  totalSessions: 2847,
  averageSessionDuration: 143000, // 2 minutes 23 seconds
  bounceRate: 34.2,
};

const defaultAnalytics: AnalyticsData = {
  profileViews: 0,
  linkClicks: 0,
  socialClicks: 0,
  lastUpdated: new Date().toISOString(),
  dailyViews: [],
  linkAnalytics: [],
  socialPlatformAnalytics: [],
  deviceTypes: {
    mobile: 0,
    desktop: 0,
    tablet: 0,
  },
  countries: {},
  referrers: {},
  totalSessions: 0,
  averageSessionDuration: 0,
  bounceRate: 0,
};

// Helper function to get today's date string
const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};

// Helper function to get device type
const getDeviceType = (): 'mobile' | 'desktop' | 'tablet' => {
  if (typeof window === 'undefined') return 'desktop';
  
  const userAgent = window.navigator.userAgent;
  if (/tablet|ipad|playbook|silk/i.test(userAgent)) {
    return 'tablet';
  }
  if (/mobile|iphone|ipod|android|blackberry|opera|mini|windows\sce|palm|smartphone|iemobile/i.test(userAgent)) {
    return 'mobile';
  }
  return 'desktop';
};

// Helper function to get country (simplified - in production you'd use a geolocation service)
const getCountry = (): string => {
  // In a real app, you'd use a service like ipapi.co or similar
  // For now, we'll use timezone as a rough indicator
  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const countryMap: { [key: string]: string } = {
      'America/New_York': 'United States',
      'America/Los_Angeles': 'United States',
      'America/Chicago': 'United States',
      'America/Denver': 'United States',
      'Europe/London': 'United Kingdom',
      'Europe/Paris': 'France',
      'Europe/Berlin': 'Germany',
      'Europe/Rome': 'Italy',
      'Europe/Madrid': 'Spain',
      'Asia/Tokyo': 'Japan',
      'Asia/Seoul': 'South Korea',
      'Asia/Shanghai': 'China',
      'Asia/Hong_Kong': 'Hong Kong',
      'Asia/Singapore': 'Singapore',
      'Australia/Sydney': 'Australia',
      'Australia/Melbourne': 'Australia',
      'America/Toronto': 'Canada',
      'America/Vancouver': 'Canada',
    };
    
    return countryMap[timezone] || 'Other';
  } catch {
    return 'Other';
  }
};

// Helper function to get referrer
const getReferrer = (): string => {
  if (typeof window === 'undefined') return 'Direct';
  
  const referrer = document.referrer;
  if (!referrer) return 'Direct';
  
  try {
    const url = new URL(referrer);
    const hostname = url.hostname;
    
    if (hostname.includes('google')) return 'Google';
    if (hostname.includes('facebook')) return 'Facebook';
    if (hostname.includes('twitter') || hostname.includes('t.co')) return 'Twitter';
    if (hostname.includes('instagram')) return 'Instagram';
    if (hostname.includes('linkedin')) return 'LinkedIn';
    if (hostname.includes('youtube')) return 'YouTube';
    if (hostname.includes('tiktok')) return 'TikTok';
    
    return hostname;
  } catch {
    return 'Other';
  }
};

// Helper function to categorize links
const categorizeLink = (title: string, url: string): 'social' | 'website' | 'content' | 'contact' => {
  const lowerTitle = title.toLowerCase();
  const lowerUrl = url.toLowerCase();
  
  if (lowerTitle.includes('contact') || lowerTitle.includes('email') || lowerUrl.includes('mailto:')) {
    return 'contact';
  }
  if (lowerTitle.includes('portfolio') || lowerTitle.includes('project') || lowerTitle.includes('work')) {
    return 'content';
  }
  if (lowerUrl.includes('instagram') || lowerUrl.includes('twitter') || lowerUrl.includes('facebook') || 
      lowerUrl.includes('linkedin') || lowerUrl.includes('youtube') || lowerUrl.includes('tiktok')) {
    return 'social';
  }
  return 'website';
};

// Helper function to categorize social platforms
const categorizeSocialPlatform = (platform: string): 'messaging' | 'social' | 'professional' | 'other' => {
  const lowerPlatform = platform.toLowerCase();
  
  if (lowerPlatform.includes('message') || lowerPlatform.includes('sms') || 
      lowerPlatform.includes('telegram') || lowerPlatform.includes('whatsapp') ||
      lowerPlatform.includes('email') || lowerPlatform.includes('mail')) {
    return 'messaging';
  }
  if (lowerPlatform.includes('linkedin')) {
    return 'professional';
  }
  if (lowerPlatform.includes('instagram') || lowerPlatform.includes('twitter') || 
      lowerPlatform.includes('facebook') || lowerPlatform.includes('youtube') ||
      lowerPlatform.includes('tiktok') || lowerPlatform.includes('snapchat')) {
    return 'social';
  }
  return 'other';
};

// Helper function to calculate trend
const calculateTrend = (current: number, previous: number): { trend: 'up' | 'down' | 'stable', percentage: number } => {
  if (previous === 0) {
    return { trend: 'stable', percentage: 0 };
  }
  
  const change = ((current - previous) / previous) * 100;
  
  if (Math.abs(change) < 5) {
    return { trend: 'stable', percentage: change };
  }
  
  return {
    trend: change > 0 ? 'up' : 'down',
    percentage: Math.abs(change)
  };
};

export function useAnalytics() {
  const { user } = useAuth();
  const storageKey = user ? `analytics_${user.email}` : 'analytics_guest';
  const [analytics, setAnalytics] = useStorage<AnalyticsData>(storageKey, defaultAnalytics);
  const [sessionStart] = useState(Date.now());

  // Initialize session tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const deviceType = getDeviceType();
    const country = getCountry();
    const referrer = getReferrer();
    
    setAnalytics(prev => {
      // Ensure all required properties exist with fallbacks
      const safeAnalytics = {
        ...sampleAnalytics,
        ...prev,
        deviceTypes: prev?.deviceTypes || sampleAnalytics.deviceTypes,
        countries: prev?.countries || sampleAnalytics.countries,
        referrers: prev?.referrers || sampleAnalytics.referrers,
        socialPlatformAnalytics: prev?.socialPlatformAnalytics || sampleAnalytics.socialPlatformAnalytics,
      };

      return {
        ...safeAnalytics,
        deviceTypes: {
          ...safeAnalytics.deviceTypes,
          [deviceType]: (safeAnalytics.deviceTypes[deviceType] || 0) + 1,
        },
        countries: {
          ...safeAnalytics.countries,
          [country]: (safeAnalytics.countries[country] || 0) + 1,
        },
        referrers: {
          ...safeAnalytics.referrers,
          [referrer]: (safeAnalytics.referrers[referrer] || 0) + 1,
        },
        totalSessions: safeAnalytics.totalSessions + 1,
      };
    });

    // Track session duration on page unload
    const handleBeforeUnload = () => {
      const sessionDuration = Date.now() - sessionStart;
      setAnalytics(prev => {
        const safeAnalytics = { ...sampleAnalytics, ...prev };
        const totalDuration = safeAnalytics.averageSessionDuration * (safeAnalytics.totalSessions - 1) + sessionDuration;
        return {
          ...safeAnalytics,
          averageSessionDuration: safeAnalytics.totalSessions > 0 ? totalDuration / safeAnalytics.totalSessions : 0,
        };
      });
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [sessionStart, setAnalytics]);

  const trackProfileView = useCallback(() => {
    const today = getTodayString();
    
    setAnalytics(prev => {
      const safeAnalytics = { ...sampleAnalytics, ...prev };
      const dailyViews = [...(safeAnalytics.dailyViews || [])];
      const todayIndex = dailyViews.findIndex(day => day.date === today);
      
      if (todayIndex >= 0) {
        dailyViews[todayIndex].views += 1;
      } else {
        dailyViews.push({ date: today, views: 1, clicks: 0, socialClicks: 0 });
      }
      
      // Keep only last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const filteredDailyViews = dailyViews.filter(day => 
        new Date(day.date) >= thirtyDaysAgo
      );

      return {
        ...safeAnalytics,
        profileViews: safeAnalytics.profileViews + 1,
        dailyViews: filteredDailyViews,
        lastUpdated: new Date().toISOString(),
      };
    });
  }, [setAnalytics]);

  const trackLinkClick = useCallback((linkId?: string, linkTitle?: string, linkUrl?: string) => {
    const today = getTodayString();
    
    setAnalytics(prev => {
      const safeAnalytics = { ...sampleAnalytics, ...prev };
      const dailyViews = [...(safeAnalytics.dailyViews || [])];
      const todayIndex = dailyViews.findIndex(day => day.date === today);
      
      if (todayIndex >= 0) {
        dailyViews[todayIndex].clicks += 1;
      } else {
        const todayData = dailyViews.find(day => day.date === today);
        if (todayData) {
          todayData.clicks += 1;
        } else {
          dailyViews.push({ date: today, views: 0, clicks: 1, socialClicks: 0 });
        }
      }

      let updatedLinkAnalytics = [...(safeAnalytics.linkAnalytics || [])];
      
      if (linkId && linkTitle && linkUrl) {
        const existingLinkIndex = updatedLinkAnalytics.findIndex(link => link.id === linkId);
        
        if (existingLinkIndex >= 0) {
          const existingLink = updatedLinkAnalytics[existingLinkIndex];
          const previousClicks = existingLink.clicks;
          const newClicks = previousClicks + 1;
          const ctr = existingLink.views > 0 ? (newClicks / existingLink.views) * 100 : 0;
          const trendData = calculateTrend(newClicks, previousClicks);
          
          updatedLinkAnalytics[existingLinkIndex] = {
            ...existingLink,
            clicks: newClicks,
            ctr,
            trend: trendData.trend,
            trendPercentage: trendData.percentage,
            lastClicked: new Date().toISOString(),
          };
        } else {
          updatedLinkAnalytics.push({
            id: linkId,
            title: linkTitle,
            clicks: 1,
            views: 1,
            ctr: 100,
            trend: 'stable',
            trendPercentage: 0,
            category: categorizeLink(linkTitle, linkUrl),
            lastClicked: new Date().toISOString(),
          });
        }
      }

      // Sort by clicks and keep top 20
      updatedLinkAnalytics.sort((a, b) => b.clicks - a.clicks);
      updatedLinkAnalytics = updatedLinkAnalytics.slice(0, 20);

      return {
        ...safeAnalytics,
        linkClicks: safeAnalytics.linkClicks + 1,
        linkAnalytics: updatedLinkAnalytics,
        dailyViews,
        lastUpdated: new Date().toISOString(),
      };
    });
  }, [setAnalytics]);

  const trackSocialClick = useCallback((platform?: string) => {
    const today = getTodayString();
    
    setAnalytics(prev => {
      const safeAnalytics = { ...sampleAnalytics, ...prev };
      const dailyViews = [...(safeAnalytics.dailyViews || [])];
      const todayIndex = dailyViews.findIndex(day => day.date === today);
      
      if (todayIndex >= 0) {
        dailyViews[todayIndex].socialClicks += 1;
      } else {
        const todayData = dailyViews.find(day => day.date === today);
        if (todayData) {
          todayData.socialClicks += 1;
        } else {
          dailyViews.push({ date: today, views: 0, clicks: 0, socialClicks: 1 });
        }
      }

      let updatedSocialAnalytics = [...(safeAnalytics.socialPlatformAnalytics || [])];
      
      if (platform) {
        const existingPlatformIndex = updatedSocialAnalytics.findIndex(p => p.platform.toLowerCase() === platform.toLowerCase());
        
        if (existingPlatformIndex >= 0) {
          const existingPlatform = updatedSocialAnalytics[existingPlatformIndex];
          const previousClicks = existingPlatform.clicks;
          const newClicks = previousClicks + 1;
          const trendData = calculateTrend(newClicks, previousClicks);
          
          updatedSocialAnalytics[existingPlatformIndex] = {
            ...existingPlatform,
            clicks: newClicks,
            trend: trendData.trend,
            trendPercentage: trendData.percentage,
            lastClicked: new Date().toISOString(),
          };
        } else {
          updatedSocialAnalytics.push({
            platform,
            clicks: 1,
            trend: 'stable',
            trendPercentage: 0,
            category: categorizeSocialPlatform(platform),
            lastClicked: new Date().toISOString(),
          });
        }
      }

      // Sort by clicks and keep top 15
      updatedSocialAnalytics.sort((a, b) => b.clicks - a.clicks);
      updatedSocialAnalytics = updatedSocialAnalytics.slice(0, 15);

      return {
        ...safeAnalytics,
        socialClicks: safeAnalytics.socialClicks + 1,
        socialPlatformAnalytics: updatedSocialAnalytics,
        dailyViews,
        lastUpdated: new Date().toISOString(),
      };
    });
  }, [setAnalytics]);

  const trackLinkView = useCallback((linkId: string, linkTitle: string, linkUrl: string) => {
    setAnalytics(prev => {
      const safeAnalytics = { ...sampleAnalytics, ...prev };
      let updatedLinkAnalytics = [...(safeAnalytics.linkAnalytics || [])];
      const existingLinkIndex = updatedLinkAnalytics.findIndex(link => link.id === linkId);
      
      if (existingLinkIndex >= 0) {
        const existingLink = updatedLinkAnalytics[existingLinkIndex];
        const newViews = existingLink.views + 1;
        const ctr = (existingLink.clicks / newViews) * 100;
        
        updatedLinkAnalytics[existingLinkIndex] = {
          ...existingLink,
          views: newViews,
          ctr,
        };
      } else {
        updatedLinkAnalytics.push({
          id: linkId,
          title: linkTitle,
          clicks: 0,
          views: 1,
          ctr: 0,
          trend: 'stable',
          trendPercentage: 0,
          category: categorizeLink(linkTitle, linkUrl),
        });
      }

      return {
        ...safeAnalytics,
        linkAnalytics: updatedLinkAnalytics,
        lastUpdated: new Date().toISOString(),
      };
    });
  }, [setAnalytics]);

  const getEngagementRate = useCallback(() => {
    if (analytics.profileViews === 0) return 0;
    return ((analytics.linkClicks + analytics.socialClicks) / analytics.profileViews * 100);
  }, [analytics]);

  const getTopPerformingLink = useCallback(() => {
    return analytics.linkAnalytics && analytics.linkAnalytics.length > 0 ? analytics.linkAnalytics[0] : null;
  }, [analytics]);

  const getTopPerformingSocialPlatform = useCallback(() => {
    return analytics.socialPlatformAnalytics && analytics.socialPlatformAnalytics.length > 0 ? analytics.socialPlatformAnalytics[0] : null;
  }, [analytics]);

  const getTotalInteractions = useCallback(() => {
    return analytics.linkClicks + analytics.socialClicks;
  }, [analytics]);

  const getAverageCTR = useCallback(() => {
    if (!analytics.linkAnalytics || analytics.linkAnalytics.length === 0) return 0;
    const totalCTR = analytics.linkAnalytics.reduce((sum, link) => sum + link.ctr, 0);
    return totalCTR / analytics.linkAnalytics.length;
  }, [analytics]);

  const getClicksByTimeRange = useCallback((days: number) => {
    if (!analytics.dailyViews) return 0;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return analytics.dailyViews
      .filter(day => new Date(day.date) >= cutoffDate)
      .reduce((sum, day) => sum + day.clicks, 0);
  }, [analytics]);

  const getSocialClicksByTimeRange = useCallback((days: number) => {
    if (!analytics.dailyViews) return 0;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return analytics.dailyViews
      .filter(day => new Date(day.date) >= cutoffDate)
      .reduce((sum, day) => sum + (day.socialClicks || 0), 0);
  }, [analytics]);

  const getViewsByTimeRange = useCallback((days: number) => {
    if (!analytics.dailyViews) return 0;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return analytics.dailyViews
      .filter(day => new Date(day.date) >= cutoffDate)
      .reduce((sum, day) => sum + day.views, 0);
  }, [analytics]);

  const getSocialPlatformsByCategory = useCallback(() => {
    const categories = {
      messaging: [] as SocialPlatformAnalytics[],
      social: [] as SocialPlatformAnalytics[],
      professional: [] as SocialPlatformAnalytics[],
      other: [] as SocialPlatformAnalytics[],
    };

    analytics.socialPlatformAnalytics.forEach(platform => {
      categories[platform.category].push(platform);
    });

    return categories;
  }, [analytics]);

  const resetAnalytics = useCallback(() => {
    setAnalytics(defaultAnalytics);
  }, [setAnalytics]);

  return {
    analytics,
    trackProfileView,
    trackLinkClick,
    trackSocialClick,
    trackLinkView,
    getEngagementRate,
    getTopPerformingLink,
    getTopPerformingSocialPlatform,
    getTotalInteractions,
    getAverageCTR,
    getClicksByTimeRange,
    getSocialClicksByTimeRange,
    getViewsByTimeRange,
    getSocialPlatformsByCategory,
    resetAnalytics,
  };
}