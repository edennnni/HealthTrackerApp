import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useHealth } from './healthContext';

const { width } = Dimensions.get('window');

export default function ActivityScreen({ navigation }) {
  const { todayData, weeklyData, workouts } = useHealth();
  const [activeTab, setActiveTab] = useState('week');

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: '#22c55e',
    },
  };

  const weekLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const todayWorkouts = workouts.filter((w) => {
    const workoutDate = new Date(w.timestamp).toDateString();
    const today = new Date().toDateString();
    return workoutDate === today;
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Activity</Text>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{todayData.steps}</Text>
          <Text style={styles.summaryLabel}>Steps</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>
            {(todayData.steps * 0.0008).toFixed(1)}
          </Text>
          <Text style={styles.summaryLabel}>km</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>
            {Math.round(todayData.steps * 0.04)}
          </Text>
          <Text style={styles.summaryLabel}>kcal burned</Text>
        </View>
      </View>

      <View style={styles.chartContainer}>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'week' && styles.activeTab]}
            onPress={() => setActiveTab('week')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'week' && styles.activeTabText,
              ]}
            >
              Week
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'month' && styles.activeTab]}
            onPress={() => setActiveTab('month')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'month' && styles.activeTabText,
              ]}
            >
              Month
            </Text>
          </TouchableOpacity>
        </View>

        <LineChart
          data={{
            labels: weekLabels,
            datasets: [
              {
                data:
                  weeklyData.steps.every((s) => s === 0)
                    ? [1000, 2000, 1500, 3000, 2500, 4000, todayData.steps || 1000]
                    : weeklyData.steps,
              },
            ],
          }}
          width={width - 40}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      </View>

      <View style={styles.workoutsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Workouts</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddWorkout')}>
            <Text style={styles.addButton}>+ Add</Text>
          </TouchableOpacity>
        </View>

        {todayWorkouts.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🏃</Text>
            <Text style={styles.emptyText}>No workouts logged today</Text>
            <TouchableOpacity
              style={styles.logButton}
              onPress={() => navigation.navigate('AddWorkout')}
            >
              <Text style={styles.logButtonText}>Log Workout</Text>
            </TouchableOpacity>
          </View>
        ) : (
          todayWorkouts.map((workout) => (
            <View key={workout.id} style={styles.workoutCard}>
              <Text style={styles.workoutIcon}>{workout.icon || '🏋️'}</Text>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName}>{workout.name}</Text>
                <Text style={styles.workoutDetails}>
                  {workout.duration} min · {workout.calories} kcal
                </Text>
              </View>
            </View>
          ))
        )}
      </View>

      <View style={styles.spacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: '#22c55e',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  summaryLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  chartContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginRight: 10,
  },
  activeTab: {
    backgroundColor: '#22c55e',
  },
  tabText: {
    color: '#64748b',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#ffffff',
  },
  chart: {
    borderRadius: 16,
    marginLeft: -15,
  },
  workoutsSection: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  addButton: {
    color: '#22c55e',
    fontWeight: '600',
  },
  emptyState: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 10,
  },
  emptyText: {
    color: '#64748b',
    marginBottom: 15,
  },
  logButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  logButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  workoutCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  workoutIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  workoutDetails: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  spacer: {
    height: 100,
  },
});