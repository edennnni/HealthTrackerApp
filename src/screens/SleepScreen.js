import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { useHealth } from './healthContext';

const { width } = Dimensions.get('window');

export default function SleepScreen() {
  const { todayData, weeklyData, updateSleep } = useHealth();
  const [selectedHours, setSelectedHours] = useState(todayData.sleep || 7);

  const sleepQuality = () => {
    if (selectedHours >= 7 && selectedHours <= 9) return 'Optimal';
    if (selectedHours >= 6 && selectedHours < 7) return 'Fair';
    if (selectedHours > 9) return 'Oversleeping';
    return 'Insufficient';
  };

  const qualityColor = () => {
    const quality = sleepQuality();
    switch (quality) {
      case 'Optimal':
        return '#22c55e';
      case 'Fair':
        return '#f97316';
      default:
        return '#ef4444';
    }
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
    barPercentage: 0.6,
  };

  const handleSaveSleep = () => {
    updateSleep(selectedHours);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Sleep</Text>
      </View>

      <View style={styles.sleepCard}>
        <Text style={styles.sleepEmoji}>😴</Text>
        <Text style={styles.sleepHours}>{selectedHours}h</Text>
        <Text style={[styles.sleepQuality, { color: qualityColor() }]}>
          {sleepQuality()}
        </Text>

        <View style={styles.sliderContainer}>
          {[4, 5, 6, 7, 8, 9, 10, 11, 12].map((hour) => (
            <TouchableOpacity
              key={hour}
              style={[
                styles.hourButton,
                selectedHours === hour && styles.hourButtonActive,
              ]}
              onPress={() => setSelectedHours(hour)}
            >
              <Text
                style={[
                  styles.hourText,
                  selectedHours === hour && styles.hourTextActive,
                ]}
              >
                {hour}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSaveSleep}>
          <Text style={styles.saveButtonText}>Save Sleep</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.chartContainer}>
        <Text style={styles.sectionTitle}>Weekly Sleep</Text>
        <BarChart
          data={{
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
              {
                data:
                  weeklyData.sleep.every((s) => s === 0)
                    ? [7, 6.5, 8, 7.5, 6, 9, selectedHours || 7]
                    : weeklyData.sleep,
              },
            ],
          }}
          width={width - 40}
          height={200}
          chartConfig={chartConfig}
          style={styles.chart}
          fromZero
        />
      </View>

      <View style={styles.tipsSection}>
        <Text style={styles.sectionTitle}>Sleep Tips</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>🌙</Text>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Consistent Schedule</Text>
            <Text style={styles.tipText}>
              Go to bed and wake up at the same time every day
            </Text>
          </View>
        </View>
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>📱</Text>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Limit Screen Time</Text>
            <Text style={styles.tipText}>
              Avoid screens 1 hour before bedtime
            </Text>
          </View>
        </View>
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>🌡️</Text>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Cool Environment</Text>
            <Text style={styles.tipText}>
              Keep your bedroom between 60-67°F (15-19°C)
            </Text>
          </View>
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  sleepCard: {
    backgroundColor: '#8b5cf6',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  sleepEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  sleepHours: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  sleepQuality: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 5,
    marginBottom: 25,
  },
  sliderContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  hourButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  hourButtonActive: {
    backgroundColor: '#ffffff',
  },
  hourText: {
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  hourTextActive: {
    color: '#8b5cf6',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginTop: 25,
  },
  saveButtonText: {
    color: '#8b5cf6',
    fontWeight: '600',
    fontSize: 16,
  },
  chartContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: 25,
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  chart: {
    borderRadius: 16,
    marginLeft: -15,
  },
  tipsSection: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  tipIcon: {
    fontSize: 28,
    marginRight: 15,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  tipText: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  spacer: {
    height: 100,
  },
});