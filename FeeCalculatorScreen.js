import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FeeCalculator from '../components/FeeCalculator';

const FeeCalculatorScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Course Fee Calculator</Text>
      <Text style={styles.subtitle}>
        Select your desired courses and get an instant quote
      </Text>
      <FeeCalculator />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E86AB',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#6C757D',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
});

export default FeeCalculatorScreen;