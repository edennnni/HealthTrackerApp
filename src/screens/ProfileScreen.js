import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useHealth } from './healthContext';

export default function ProfileScreen() {
  const { user, updateUserProfile, resetDailyData } = useHealth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  const bmi = (user.weight / Math.pow(user.height / 100, 2)).toFixed(1);

  const bmiCategory = () => {
    const value = parseFloat(bmi);
    if (value < 18.5) return { text: 'Underweight', color: '#3b82f6' };
    if (value < 25) return { text: 'Normal', color: '#22c55e' };
    if (value < 30) return { text: 'Overweight', color: '#f97316' };
    return { text: 'Obese', color: '#ef4444' };
  };

  const handleSave = () => {
    updateUserProfile({
      ...formData,
      weight: parseFloat(formData.weight),
      height: parseFloat(formData.height),
      age: parseInt(formData.age, 10),
      goalSteps: parseInt(formData.goalSteps, 10),
      goalCalories: parseInt(formData.goalCalories, 10),
      goalWater: parseInt(formData.goalWater, 10),
    });
    setEditing(false);
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Daily Data',
      'This will save today\'s data and reset counters. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', onPress: resetDailyData, style: 'destructive' },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity onPress={() => setEditing(!editing)}>
          <Text style={styles.editButton}>{editing ? 'Cancel' : 'Edit'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
        </View>
        {editing ? (
          <TextInput
            style={styles.nameInput}
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            placeholder="Your Name"
          />
        ) : (
          <Text style={styles.userName}>{user.name}</Text>
        )}
      </View>

      <View style={styles.bmiCard}>
        <Text style={styles.bmiLabel}>BMI</Text>
        <Text style={styles.bmiValue}>{bmi}</Text>
        <Text style={[styles.bmiCategory, { color: bmiCategory().color }]}>
          {bmiCategory().text}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Info</Text>
        <View style={styles.infoCard}>
          <InfoRow
            label="Age"
            value={formData.age}
            unit="years"
            editing={editing}
            onChangeText={(text) => setFormData({ ...formData, age: text })}
          />
          <InfoRow
            label="Weight"
            value={formData.weight}
            unit="kg"
            editing={editing}
            onChangeText={(text) => setFormData({ ...formData, weight: text })}
          />
          <InfoRow
            label="Height"
            value={formData.height}
            unit="cm"
            editing={editing}
            onChangeText={(text) => setFormData({ ...formData, height: text })}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Daily Goals</Text>
        <View style={styles.infoCard}>
          <InfoRow
            label="Steps"
            value={formData.goalSteps}
            unit="steps"
            editing={editing}
            onChangeText={(text) => setFormData({ ...formData, goalSteps: text })}
          />
          <InfoRow
            label="Calories"
            value={formData.goalCalories}
            unit="kcal"
            editing={editing}
            onChangeText={(text) => setFormData({ ...formData, goalCalories: text })}
          />
          <InfoRow
            label="Water"
            value={formData.goalWater}
            unit="glasses"
            editing={editing}
            onChangeText={(text) => setFormData({ ...formData, goalWater: text })}
          />
        </View>
      </View>

      {editing && (
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
        <Text style={styles.resetButtonText}>Reset Daily Data</Text>
      </TouchableOpacity>

      <View style={styles.spacer} />
    </ScrollView>
  );
}

function InfoRow({ label, value, unit, editing, onChangeText }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      {editing ? (
        <TextInput
          style={styles.infoInput}
          value={String(value)}
          onChangeText={onChangeText}
          keyboardType="numeric"
        />
      ) : (
        <Text style={styles.infoValue}>
          {value} {unit}
        </Text>
      )}
    </View>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  editButton: {
    color: '#22c55e',
    fontWeight: '600',
    fontSize: 16,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#22c55e',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  nameInput: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    borderBottomWidth: 2,
    borderBottomColor: '#22c55e',
    paddingVertical: 5,
    textAlign: 'center',
  },
  bmiCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  bmiLabel: {
    fontSize: 14,
    color: '#64748b',
  },
  bmiValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  bmiCategory: {
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 5,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  infoLabel: {
    fontSize: 16,
    color: '#64748b',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  infoInput: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    borderBottomWidth: 1,
    borderBottomColor: '#22c55e',
    paddingVertical: 2,
    minWidth: 80,
    textAlign: 'right',
  },
  saveButton: {
    backgroundColor: '#22c55e',
    marginHorizontal: 20,
    marginTop: 25,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
  resetButton: {
    marginHorizontal: 20,
    marginTop: 15,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  resetButtonText: {
    color: '#ef4444',
    fontWeight: '600',
    fontSize: 16,
  },
  spacer: {
    height: 100,
  },
});