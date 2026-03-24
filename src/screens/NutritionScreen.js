import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useHealth } from './healthContext';

export default function NutritionScreen({ navigation }) {
  const { todayData, user, meals, updateWater } = useHealth();

  const caloriesRemaining = user.goalCalories - todayData.calories;
  const waterGlasses = Array.from({ length: user.goalWater }, (_, i) => i);

  const todayMeals = meals.filter((m) => {
    const mealDate = new Date(m.timestamp).toDateString();
    const today = new Date().toDateString();
    return mealDate === today;
  });

  const mealsByType = {
    breakfast: todayMeals.filter((m) => m.type === 'breakfast'),
    lunch: todayMeals.filter((m) => m.type === 'lunch'),
    dinner: todayMeals.filter((m) => m.type === 'dinner'),
    snack: todayMeals.filter((m) => m.type === 'snack'),
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Nutrition</Text>
      </View>

      <View style={styles.calorieCard}>
        <View style={styles.calorieCircle}>
          <Text style={styles.calorieValue}>{caloriesRemaining}</Text>
          <Text style={styles.calorieLabel}>kcal remaining</Text>
        </View>
        <View style={styles.calorieStats}>
          <View style={styles.calorieStat}>
            <Text style={styles.calorieStatValue}>{user.goalCalories}</Text>
            <Text style={styles.calorieStatLabel}>Goal</Text>
          </View>
          <View style={styles.calorieStat}>
            <Text style={styles.calorieStatValue}>{todayData.calories}</Text>
            <Text style={styles.calorieStatLabel}>Eaten</Text>
          </View>
        </View>
      </View>

      <View style={styles.waterSection}>
        <Text style={styles.sectionTitle}>Water Intake</Text>
        <View style={styles.waterContainer}>
          {waterGlasses.map((i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.waterGlass,
                i < todayData.water && styles.waterGlassFilled,
              ]}
              onPress={() => {
                if (i >= todayData.water) {
                  updateWater(1);
                }
              }}
            >
              <Text style={styles.waterIcon}>
                {i < todayData.water ? '💧' : '○'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.waterText}>
          {todayData.water} of {user.goalWater} glasses
        </Text>
      </View>

      <View style={styles.mealsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Meals</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddMeal')}>
            <Text style={styles.addButton}>+ Add Meal</Text>
          </TouchableOpacity>
        </View>

        {['breakfast', 'lunch', 'dinner', 'snack'].map((mealType) => (
          <View key={mealType} style={styles.mealTypeSection}>
            <Text style={styles.mealTypeTitle}>
              {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
            </Text>
            {mealsByType[mealType].length === 0 ? (
              <TouchableOpacity
                style={styles.emptyMeal}
                onPress={() => navigation.navigate('AddMeal', { type: mealType })}
              >
                <Text style={styles.emptyMealText}>+ Add {mealType}</Text>
              </TouchableOpacity>
            ) : (
              mealsByType[mealType].map((meal) => (
                <View key={meal.id} style={styles.mealCard}>
                  <View style={styles.mealInfo}>
                    <Text style={styles.mealName}>{meal.name}</Text>
                    <Text style={styles.mealMacros}>
                      P: {meal.protein}g · C: {meal.carbs}g · F: {meal.fat}g
                    </Text>
                  </View>
                  <Text style={styles.mealCalories}>{meal.calories} kcal</Text>
                </View>
              ))
            )}
          </View>
        ))}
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
  calorieCard: {
    backgroundColor: '#f97316',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 25,
    flexDirection: 'row',
    alignItems: 'center',
  },
  calorieCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calorieValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  calorieLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  calorieStats: {
    flex: 1,
    marginLeft: 20,
  },
  calorieStat: {
    marginBottom: 15,
  },
  calorieStatValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  calorieStatLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  waterSection: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  waterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  waterGlass: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  waterGlassFilled: {
    backgroundColor: '#dbeafe',
  },
  waterIcon: {
    fontSize: 18,
  },
  waterText: {
    textAlign: 'center',
    color: '#64748b',
  },
  mealsSection: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  addButton: {
    color: '#f97316',
    fontWeight: '600',
  },
  mealTypeSection: {
    marginBottom: 20,
  },
  mealTypeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  emptyMeal: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    borderColor: '#f1f5f9',
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  emptyMealText: {
    color: '#94a3b8',
  },
  mealCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mealInfo: {
    flex: 1,
  },
  mealName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
  },
  mealMacros: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  mealCalories: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f97316',
  },
  spacer: {
    height: 100,
  },
});