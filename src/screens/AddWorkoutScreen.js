import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useHealth } from './healthContext';

const WORKOUT_PRESETS = [
  { name: 'Running', icon: '🏃', duration: 30, calories: 300 },
  { name: 'Cycling', icon: '🚴', duration: 45, calories: 400 },
  { name: 'Swimming', icon: '🏊', duration: 30, calories: 350 },
  { name: 'Weight Training', icon: '🏋️', duration: 45, calories: 200 },
  { name: 'Yoga', icon: '🧘', duration: 60, calories: 180 },
  { name: 'Walking', icon: '🚶', duration: 30, calories: 150 },
  { name: 'HIIT', icon: '⚡', duration: 20, calories: 250 },
  { name: 'Pilates', icon: '🤸', duration: 45, calories: 200 },
];

export default function AddWorkoutScreen({ navigation }) {
  const { addWorkout } = useHealth();

  const [workoutData, setWorkoutData] = useState({
    name: '',
    icon: '🏋️',
    duration: '',
    calories: '',
    notes: '',
  });

  const handleAddWorkout = () => {
    if (!workoutData.name || !workoutData.duration) {
      return;
    }

    addWorkout({
      name: workoutData.name,
      icon: workoutData.icon,
      duration: parseInt(workoutData.duration, 10) || 0,
      calories: parseInt(workoutData.calories, 10) || 0,
      notes: workoutData.notes,
    });

    navigation.goBack();
  };

  const handlePresetSelect = (preset) => {
    setWorkoutData({
      name: preset.name,
      icon: preset.icon,
      duration: String(preset.duration),
      calories: String(preset.calories),
      notes: '',
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Log Workout</Text>
        <TouchableOpacity onPress={handleAddWorkout}>
          <Text style={styles.saveButton}>Save</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.presetsSection}>
        <Text style={styles.presetsTitle}>Choose Activity</Text>
        <View style={styles.presetsGrid}>
          {WORKOUT_PRESETS.map((preset, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.presetCard,
                workoutData.name === preset.name && styles.presetCardActive,
              ]}
              onPress={() => handlePresetSelect(preset)}
            >
              <Text style={styles.presetIcon}>{preset.icon}</Text>
              <Text style={styles.presetName}>{preset.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Activity Name</Text>
        <TextInput
          style={styles.input}
          value={workoutData.name}
          onChangeText={(text) => setWorkoutData({ ...workoutData, name: text })}
          placeholder="e.g., Morning Run"
        />

        <View style={styles.row}>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Duration (min)</Text>
            <TextInput
              style={styles.input}
              value={workoutData.duration}
              onChangeText={(text) =>
                setWorkoutData({ ...workoutData, duration: text })
              }
              placeholder="30"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Calories Burned</Text>
            <TextInput
              style={styles.input}
              value={workoutData.calories}
              onChangeText={(text) =>
                setWorkoutData({ ...workoutData, calories: text })
              }
              placeholder="200"
              keyboardType="numeric"
            />
          </View>
        </View>

        <Text style={styles.label}>Notes (optional)</Text>
        <TextInput
          style={[styles.input, styles.notesInput]}
          value={workoutData.notes}
          onChangeText={(text) => setWorkoutData({ ...workoutData, notes: text })}
          placeholder="How did you feel?"
          multiline
          numberOfLines={3}
        />
      </View>

      <TouchableOpacity style={styles.addButton} onPress={handleAddWorkout}>
        <Text style={styles.addButtonText}>Log Workout</Text>
      </TouchableOpacity>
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
  saveButton: {
    color: '#22c55e',
    fontSize: 16,
    fontWeight: '600',
  },
  presetsSection: {
    paddingHorizontal: 20,
  },
  presetsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  presetsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  presetCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    width: '23%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  presetCardActive: {
    borderColor: '#22c55e',
    backgroundColor: '#f0fdf4',
  },
  presetIcon: {
    fontSize: 28,
    marginBottom: 5,
  },
  presetName: {
    fontSize: 10,
    color: '#1e293b',
    textAlign: 'center',
  },
  form: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  label: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
  },
  notesInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 15,
  },
  halfInput: {
    flex: 1,
  },
  addButton: {
    backgroundColor: '#22c55e',
    marginHorizontal: 20,
    marginTop: 30,
    marginBottom: 40,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});