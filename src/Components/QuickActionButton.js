import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useHealth } from '../screens/healthContext';

export default function QuickActionButton({
  icon,
  label,
  onPress,
  color,
  isWater,
}) {
  const { updateWater } = useHealth();

  const handlePress = () => {
    if (isWater) {
      updateWater(1);
    } else {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color + '15' }]}
      onPress={handlePress}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '23%',
    aspectRatio: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 28,
    marginBottom: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
  },
});