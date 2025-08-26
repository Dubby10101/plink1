import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { BarChart, DollarSign, Target, Plus, Banknote, Landmark, ArrowRight, CheckCircle } from 'lucide-react-native';
import TabbedSlider from '@/components/TabbedSlider';

const CustomProgressBar = ({ progress, styles }: { progress: number, styles: any }) => {
  return (
    <View style={styles.progressBarContainer}>
      <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
    </View>
  );
};

const OverviewScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = createStyles(theme);

  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.balanceCard}>
        <View style={styles.balanceHeader}>
          <DollarSign size={24} color="#FFFFFF" />
          <TouchableOpacity style={styles.withdrawButton}>
            <Text style={styles.withdrawButtonText}>{t('tips.withdraw')}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.balanceAmount}>$385.00</Text>
        <Text style={styles.balanceLabel}>{t('tips.availableBalance')}</Text>
      </View>
      <View style={styles.summaryContainer}>
        <View style={[styles.summaryBox, { backgroundColor: '#28a745' }]}>
          <BarChart size={24} color="#FFFFFF" />
          <Text style={styles.summaryAmount}>$2,450.00</Text>
          <Text style={styles.summaryLabel}>{t('tips.totalEarned')}</Text>
        </View>
        <View style={[styles.summaryBox, { backgroundColor: '#ffc107' }]}>
          <DollarSign size={24} color="#FFFFFF" />
          <Text style={styles.summaryAmount}>3</Text>
          <Text style={styles.summaryLabel}>{t('tips.totalTips')}</Text>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('tips.recentActivity')}</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityHeader}>
            <View style={styles.activityIconContainer}>
              <DollarSign size={20} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.activityTitle}>{t('tips.tipFrom')}</Text>
              <Text style={styles.activityDate}>Jan 25, 2024</Text>
            </View>
            <Text style={styles.activityAmount}>+$25.00</Text>
          </View>
        </View>
        <View style={styles.activityCard}>
          <View style={styles.activityHeader}>
            <View style={styles.activityIconContainer}>
              <Target size={20} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.activityTitle}>{t('tips.goalNewCamera')}</Text>
              <Text style={styles.activityDate}>Jan 24, 2024</Text>
            </View>
            <Text style={styles.activityAmount}>+$50.00</Text>
          </View>
        </View>
        <View style={styles.activityCard}>
          <View style={styles.activityHeader}>
            <View style={styles.activityIconContainer}>
              <ArrowRight size={20} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.activityTitle}>{t('tips.withdrawalToChase')}</Text>
              <Text style={styles.activityDate}>Jan 23, 2024</Text>
            </View>
            <Text style={[styles.activityAmount, { color: theme.colors.error }]}>-$200.00</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const GoalsScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = createStyles(theme);

  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t('tips.tipGoals')}</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      <View style={styles.goalCard}>
        <Text style={styles.goalTitle}>{t('tips.newCameraEquipment')}</Text>
        <Text style={styles.goalDescription}>{t('tips.newCameraDesc')}</Text>
        <CustomProgressBar progress={0.57} styles={styles} />
        <View style={styles.goalProgress}>
          <Text style={styles.goalAmount}>$850.00 / $1,500.00</Text>
          <Text style={styles.goalPercentage}>57%</Text>
        </View>
        <Text style={styles.goalDueDate}>{t('tips.due')} Mar 15, 2024</Text>
      </View>
      <View style={styles.goalCard}>
        <Text style={styles.goalTitle}>{t('tips.studioSetup')}</Text>
        <Text style={styles.goalDescription}>{t('tips.studioSetupDesc')}</Text>
        <CustomProgressBar progress={0.4} styles={styles} />
        <View style={styles.goalProgress}>
          <Text style={styles.goalAmount}>$1,200.00 / $3,000.00</Text>
          <Text style={styles.goalPercentage}>40%</Text>
        </View>
        <Text style={styles.goalDueDate}>Due Apr 30, 2024</Text>
      </View>
    </ScrollView>
  );
};

const BankingScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = createStyles(theme);

  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t('tips.bankAccounts')}</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      <View style={styles.bankAccountCard}>
        <View style={styles.bankIconContainer}>
          <Landmark size={24} color={theme.colors.primary} />
        </View>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.bankName}>{t('tips.chaseBank')}</Text>
          <Text style={styles.bankAccountDetails}>{t('tips.checkingAccount')}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <View style={styles.bankAccountTags}>
            <Text style={styles.primaryTag}>{t('tips.primary')}</Text>
            <Text style={styles.verifiedTag}>{t('tips.verified')}</Text>
          </View>
          <Text style={styles.addedDate}>{t('tips.added')} Jan 10, 2024</Text>
          <TouchableOpacity style={styles.withdrawLink}>
            <Text style={styles.withdrawLinkText}>{t('tips.withdraw')}</Text>
            <ArrowRight size={16} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default function TipsScreen() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = createStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('tips.title')}</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Banknote size={20} color={theme.colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <DollarSign size={20} color={theme.colors.text} />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView>
        <TabbedSlider
          tabs={[
            { id: 'overview', title: t('tips.overview'), content: <OverviewScreen /> },
            { id: 'goals', title: t('tips.goals'), content: <GoalsScreen /> },
            { id: 'banking', title: t('tips.banking'), content: <BankingScreen /> },
          ]}
          activeColor={theme.colors.primary}
          inactiveColor={theme.colors.textSecondary}
          backgroundColor={theme.colors.surface}
        />
      </ScrollView>
      <View style={styles.developmentMessage}>
        <Text style={styles.developmentMessageText}>{t('tips.developmentNote')}</Text>
      </View>
    </SafeAreaView>
  );
}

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
    paddingVertical: 12,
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
  },
  segmentedControl: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: theme.colors.surface,
    borderRadius: 8,
    margin: 16,
    padding: 4,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
  },
  activeSegment: {
    backgroundColor: theme.colors.primary,
  },
  segmentText: {
    textAlign: 'center',
    fontSize: 16,
    color: theme.colors.text,
  },
  activeSegmentText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  screenContainer: {
    flex: 1,
    padding: 16,
  },
  balanceCard: {
    backgroundColor: theme.colors.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  withdrawButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  withdrawButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  balanceLabel: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryBox: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: '48%',
  },
  summaryAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    padding: 8,
  },
  quickActionsContainer: {
    flexDirection: 'row',
  },
  quickActionButton: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  goalDescription: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginVertical: 8,
  },
  goalProgress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  goalAmount: {
    fontSize: 12,
    color: theme.colors.text,
  },
  goalPercentage: {
    fontSize: 12,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  goalDueDate: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 8,
  },
  bankAccountCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankAccountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankIconContainer: {
    backgroundColor: theme.colors.primary + '20',
    borderRadius: 20,
    padding: 8,
    marginRight: 12,
  },
  bankName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  bankAccountDetails: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  bankAccountTags: {
    flexDirection: 'row',
    marginLeft: 'auto',
  },
  primaryTag: {
    backgroundColor: theme.colors.primary,
    color: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  verifiedTag: {
    backgroundColor: theme.colors.success,
    color: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  addedDate: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  withdrawLink: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  withdrawLinkText: {
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginVertical: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
  },
  activityCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  activityDate: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  activityAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.success,
    marginLeft: 'auto',
  },
  developmentMessage: {
    backgroundColor: theme.colors.primary + '20',
    padding: 16,
    marginHorizontal: 24,
    borderRadius: 12,
    marginTop: 16,
    marginBottom: 16,
  },
  developmentMessageText: {
    color: theme.colors.primary,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
    lineHeight: 20,
  },
});