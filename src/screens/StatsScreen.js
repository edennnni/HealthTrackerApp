import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LineChart, ProgressChart } from 'react-native-chart-kit';
import { useHealth } from './healthContext';

const { width } = Dimensions.get('window');

export default function StatsScreen({ navigation }) {
  const { weeklyData, user } = useHealth();

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
  };

  const avgSteps = Math.round(
    weeklyData.steps.reduce((a, b) => a + b, 0) / 7
  );
  const avgCalories = Math.round(
    weeklyData.calories.reduce((a, b) => a + b, 0) / 7
  );
  const avgSleep =
    (weeklyData.sleep.reduce((a, b) => a + b, 0) / 7).toFixed(1);

  const goalProgress = {
    steps: avgSteps / user.goalSteps,
    calories: avgCalories / user.goalCalories,
    sleep: parseFloat(avgSleep) / 8,
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Statistics</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={styles.summarySection}>
        <Text style={styles.sectionTitle}>Weekly Averages</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryIcon}>👟</Text>
            <Text style={styles.summaryValue}>{avgSteps}</Text>
            <Text style={styles.summaryLabel}>Avg Steps</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryIcon}>🔥</Text>
            <Text style={styles.summaryValue}>{avgCalories}</Text>
            <Text style={styles.summaryLabel}>Avg Calories</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryIcon}>😴</Text>
            <Text style={styles.summaryValue}>{avgSleep}h</Text>
            <Text style={styles.summaryLabel}>Avg Sleep</Text>
          </View>
        </View>
      </View>

      <View style={styles.chartSection}>
        <Text style={styles.sectionTitle}>Goal Progress</Text>
        <View style={styles.chartCard}>
          <ProgressChart
            data={{
              labels: ['Steps', 'Cal', 'Sleep'],
              data: [
                Math.min(goalProgress.steps, 1),
                Math.min(goalProgress.calories, 1),
                Math.min(goalProgress.sleep, 1),
              ],
            }}
            width={width - 80}
            height={180}
            strokeWidth={12}
            radius={32}
            chartConfig={{
              ...chartConfig,
              color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
            }}
            hideLegend={false}
          />
        </View>
      </View>

      <View style={styles.chartSection}>
        <Text style={styles.sectionTitle}>Steps Trend</Text>
        <View style={styles.chartCard}>
          <LineChart
            data={{
              labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
              datasets: [
                {
                  data:
                    weeklyData.steps.every((s) => s === 0)
                      ? [5000, 7000, 6000, 8000, 7500, 9000, 8000]
                      : weeklyData.steps,
                },
              ],
            }}
            width={width - 80}
            height={200}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />
        </View>
      </View>

      <View style={styles.chartSection}>
        <Text style={styles.sectionTitle}>Sleep Pattern</Text>
        <View style={styles.chartCard}>
          <LineChart
            data={{
              labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
              datasets: [
                {
                  data:
                    weeklyData.sleep.every((s) => s === 0)
                      ? [7, 6.5, 8, 7.5, 6, 9, 7.5]
                      : weeklyData.sleep,
                  color: () => '#8b5cf6',
                },
              ],
            }}
            width={width - 80}
            height={200}
            chartConfig={{
              ...chartConfig,
              color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
            }}
            bezier
            style={styles.chart}
          />
        </View>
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
  backButton: {
    color: '#64748b',
    fontSize: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  summarySection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    width: '31%',
    alignItems: 'center',
  },
  summaryIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  summaryLabel: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 4,
  },
  chartSection: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  chartCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  chart: {
    borderRadius: 16,
  },
  spacer: {
    height: 100,
  },
});