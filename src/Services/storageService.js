import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(`@health_${key}`, jsonValue);
  } catch (error) {
    console.log('Error saving data:', error);
  }
};

export const getData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(`@health_${key}`);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.log('Error reading data:', error);
    return null;
  }
};

export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(`@health_${key}`);
  } catch (error) {
    console.log('Error removing data:', error);
  }
};

export const clearAllData = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const healthKeys = keys.filter((k) => k.startsWith('@health_'));
    await AsyncStorage.multiRemove(healthKeys);
  } catch (error) {
    console.log('Error clearing data:', error);
  }
};