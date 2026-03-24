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

const MEAL_PRESETS = [
  { name: 'Oatmeal', calories: 150, protein: 5, carbs: 27, fat: 3, type: 'breakfast' },
  { name: 'Eggs (2)', calories: 140, protein: 12, carbs: 1, fat: 10, type: 'breakfast' },
  { name: 'Grilled Chicken', calories: 280, protein: 35, carbs: 0, fat: 12, type: 'lunch' },
  { name: 'Salad', calories: 120, protein: 3, carbs: 12, fat: 7, type: 'lunch' },
  { name: 'Rice (1 cup)', calories: 200, protein: 4, carbs: 45, fat: 0, type: 'dinner' },
  { name: 'Salmon', calories: 350, protein: 30, carbs: 0, fat: 22, type: 'dinner' },
  { name: 'Apple', calories: 95, protein: 0, carbs: 25, fat: 0, type: 'snack' },
  { name: 'Protein Bar', calories: 200, protein: 20, carbs: 22, fat: 8, type: 'snack' },
];

export default function AddMealScreen({ navigation, route }) {
  const { addMeal } = useHealth();
  const initialType = route.params?.type || 'breakfast';

  const [mealData, setMealData] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    type: initialType,
  });

  const handleAddMeal = () => {
    if (!mealData.name || !mealData.calories) {
      return;
    }

    addMeal({
      name: mealData.name,
      calories: parseInt(mealData.calories, 10) || 0,
      protein: parseInt(mealData.protein, 10) || 0,
      carbs: parseInt(mealData.carbs, 10) || 0,
      fat: parseInt(mealData.fat, 10) || 0,
      type: mealData.type,
    });

    navigation.goBack();
  };

  const handlePresetSelect = (preset) => {
    setMealData({
      name: preset.name,
      calories: String(preset.calories),
      protein: String(preset.protein),
      carbs: String(preset.carbs),
      fat: String(preset.fat),
      type: preset.type,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Add Meal</Text>
        <TouchableOpacity onPress={handleAddMeal}>
          <Text style={styles.saveButton}>Save</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.typeSelector}>
        {['breakfast', 'lunch', 'dinner', 'snack'].map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.typeButton,
              mealData.type === type && styles.typeButtonActive,
            ]}
            onPress={() => setMealData({ ...mealData, type })}
          >
            <Text
              style={[
                styles.typeButtonText,
                mealData.type === type && styles.typeButtonTextActive,
              ]}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Meal Name</Text>
        <TextInput
          style={styles.input}
          value={mealData.name}
          onChangeText={(text) => setMealData({ ...mealData, name: text })}
          placeholder="e.g., Grilled Chicken Salad"
        />

        <Text style={styles.label}>Calories</Text>
        <TextInput
          style={styles.input}
          value={mealData.calories}
          onChangeText={(text) => setMealData({ ...mealData, calories: text })}
          placeholder="kcal"
          keyboardType="numeric"
        />

        <View style={styles.macroRow}>
          <View style={styles.macroInput}>
            <Text style={styles.label}>Protein (g)</Text>
            <TextInput
              style={styles.input}
              value={mealData.protein}
              onChangeText={(text) => setMealData({ ...mealData, protein: text })}
              placeholder="0"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.macroInput}>
            <Text style={styles.label}>Carbs (g)</Text>
            <TextInput
              style={styles.input}
              value={mealData.carbs}
              onChangeText={(text) => setMealData({ ...mealData, carbs: text })}
              placeholder="0"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.macroInput}>
            <Text style={styles.label}>Fat (g)</Text>
            <TextInput
              style={styles.input}
              value={mealData.fat}
              onChangeText={(text) => setMealData({ ...mealData, fat: text })}
              placeholder="0"
              keyboardType="numeric"
            />
          </View>
        </View>
      </View>

      <View style={styles.presetsSection}>
        <Text style={styles.presetsTitle}>Quick Add</Text>
        <View style={styles.presetsGrid}>
          {MEAL_PRESETS.map((preset, index) => (
            <TouchableOpacity
              key={index}
              style={styles.presetCard}
              onPress={() => handlePresetSelect(preset)}
            >
              <Text style={styles.presetName}>{preset.name}</Text>
              <Text style={styles.presetCalories}>{preset.calories} kcal</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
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
    color: '#f97316',
    fontSize: 16,
    fontWeight: '600',
  },
  typeSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 4,
    borderRadius: 8,
  },
  typeButtonActive: {
    backgroundColor: '#f97316',
  },
  typeButtonText: {
    color: '#64748b',
    fontWeight: '500',
    fontSize: 12,
  },
  typeButtonTextActive: {
    color: '#ffffff',
  },
  form: {
    paddingHorizontal: 20,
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
  macroRow: {
    flexDirection: 'row',
    gap: 10,
  },
  macroInput: {
    flex: 1,
  },
  presetsSection: {
    paddingHorizontal: 20,
    marginTop: 30,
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
    width: '48%',
  },
  presetName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  presetCalories: {
    fontSize: 12,
    color: '#f97316',
    marginTop: 4,
  },
});