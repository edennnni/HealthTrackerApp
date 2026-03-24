import React, { createContext, useContext, useState, useEffect } from 'react';
import { getData, saveData } from '../Services/storageService';

const HealthContext = createContext();

export function HealthProvider({ children }) {
  const [user, setUser] = useState({
    name: 'User',
    age: 25,
    weight: 70,
    height: 175,
    goalSteps: 10000,
    goalCalories: 2000,
    goalWater: 8,
  });

  const [todayData, setTodayData] = useState({
    steps: 0,
    calories: 0,
    water: 0,
    sleep: 0,
    heartRate: 0,
    workouts: [],
  });

  const [weeklyData, setWeeklyData] = useState({
    steps: [0, 0, 0, 0, 0, 0, 0],
    calories: [0, 0, 0, 0, 0, 0, 0],
    sleep: [0, 0, 0, 0, 0, 0, 0],
  });

  const [meals, setMeals] = useState([]);
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    loadStoredData();
  }, []);

  useEffect(() => {
    saveData('todayData', todayData);
    saveData('meals', meals);
    saveData('workouts', workouts);
  }, [todayData, meals, workouts]);

  const loadStoredData = async () => {
    const storedToday = await getData('todayData');
    const storedMeals = await getData('meals');
    const storedWorkouts = await getData('workouts');
    const storedUser = await getData('user');
    const storedWeekly = await getData('weeklyData');

    if (storedToday) setTodayData(storedToday);
    if (storedMeals) setMeals(storedMeals);
    if (storedWorkouts) setWorkouts(storedWorkouts);
    if (storedUser) setUser(storedUser);
    if (storedWeekly) setWeeklyData(storedWeekly);
  };

  const updateSteps = (steps) => {
    setTodayData((prev) => ({ ...prev, steps }));
  };

  const updateCalories = (calories) => {
    setTodayData((prev) => ({ ...prev, calories: prev.calories + calories }));
  };

  const updateWater = (glasses) => {
    setTodayData((prev) => ({ ...prev, water: prev.water + glasses }));
  };

  const updateSleep = (hours) => {
    setTodayData((prev) => ({ ...prev, sleep: hours }));
  };

  const updateHeartRate = (rate) => {
    setTodayData((prev) => ({ ...prev, heartRate: rate }));
  };

  const addMeal = (meal) => {
    const newMeal = {
      id: Date.now(),
      ...meal,
      timestamp: new Date().toISOString(),
    };
    setMeals((prev) => [...prev, newMeal]);
    updateCalories(meal.calories);
  };

  const addWorkout = (workout) => {
    const newWorkout = {
      id: Date.now(),
      ...workout,
      timestamp: new Date().toISOString(),
    };
    setWorkouts((prev) => [...prev, newWorkout]);
  };

  const updateUserProfile = (updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      saveData('user', updated);
      return updated;
    });
  };

  const resetDailyData = () => {
    const newWeekly = {
      steps: [...weeklyData.steps.slice(1), todayData.steps],
      calories: [...weeklyData.calories.slice(1), todayData.calories],
      sleep: [...weeklyData.sleep.slice(1), todayData.sleep],
    };
    setWeeklyData(newWeekly);
    saveData('weeklyData', newWeekly);

    setTodayData({
      steps: 0,
      calories: 0,
      water: 0,
      sleep: 0,
      heartRate: 0,
      workouts: [],
    });
    setMeals([]);
  };

  return (
    <HealthContext.Provider
      value={{
        user,
        todayData,
        weeklyData,
        meals,
        workouts,
        updateSteps,
        updateCalories,
        updateWater,
        updateSleep,
        updateHeartRate,
        addMeal,
        addWorkout,
        updateUserProfile,
        resetDailyData,
      }}
    >
      {children}
    </HealthContext.Provider>
  );
}

export function useHealth() {
  const context = useContext(HealthContext);
  if (!context) {
    throw new Error('useHealth must be used within HealthProvider');
  }
  return context;
}