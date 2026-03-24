import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useHealth } from './healthContext';
import ProgressRing from '../Components/ProgressRing';
import StatCard from '../Components/StatCard';
import QuickActionButton from '../Components/QuickActionButton';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const { user, todayData } = useHealth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const stepsProgress = (todayData.steps / user.goalSteps) * 100;
  const caloriesProgress = (todayData.calories / user.goalCalories) * 100;
  const waterProgress = (todayData.water / user.goalWater) * 100;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{getGreeting()},</Text>
          <Text style={styles.userName}>{user.name}</Text>
        </View>
        <TouchableOpacity
          style={styles.statsButton}
          onPress={() => navigation.navigate('Stats')}
        >
          <Text style={styles.statsButtonText}>📊</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.mainProgress}>
        <ProgressRing
          progress={stepsProgress}
          size={200}
          strokeWidth={15}
          color="#22c55e"
        >
          <Text style={styles.progressValue}>{todayData.steps}</Text>
          <Text style={styles.progressLabel}>steps</Text>
          <Text style={styles.progressGoal}>Goal: {user.goalSteps}</Text>
        </ProgressRing>
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          icon="🔥"
          value={todayData.calories}
          label="Calories"
          progress={caloriesProgress}
          color="#f97316"
        />
        <StatCard
          icon="💧"
          value={`${todayData.water}/${user.goalWater}`}
          label="Water (glasses)"
          progress={waterProgress}
          color="#3b82f6"
        />
        <StatCard
          icon="😴"
          value={`${todayData.sleep}h`}
          label="Sleep"
          progress={(todayData.sleep / 8) * 100}
          color="#8b5cf6"
        />
        <StatCard
          icon="❤️"
          value={todayData.heartRate || '--'}
          label="Heart Rate"
          progress={0}
          color="#ef4444"
          unit="bpm"
        />
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <QuickActionButton
          icon="🍽️"
          label="Log Meal"
          onPress={() => navigation.navigate('AddMeal')}
          color="#f97316"
        />
        <QuickActionButton
          icon="🏋️"
          label="Log Workout"
          onPress={() => navigation.navigate('AddWorkout')}
          color="#22c55e"
        />
        <QuickActionButton
          icon="💧"
          label="Add Water"
          onPress={() => {}}
          color="#3b82f6"
          isWater
        />
        <QuickActionButton
          icon="😴"
          label="Log Sleep"
          onPress={() => navigation.navigate('Sleep')}
          color="#8b5cf6"
        />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 16,
    color: '#64748b',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  statsButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsButtonText: {
    fontSize: 24,
  },
  mainProgress: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  progressValue: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  progressLabel: {
    fontSize: 16,
    color: '#64748b',
  },
  progressGoal: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  spacer: {
    height: 100,
  },
});