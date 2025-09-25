import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';

const Header = () => {
  return (
    <View style={styles.header}>
      <Image 
        source={require('../assets/logo.png')}  // Correct relative path
        style={styles.logo}
        resizeMode="contain"
        onError={(error) => console.log('Image loading error:', error)}
      />
      <Text style={styles.title}>Empowering the Nation</Text>
      <Text style={styles.subtitle}>Skills Training for Domestic Workers & Gardeners</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8F9FA',
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E86AB',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#6C757D',
    textAlign: 'center',
    marginTop: 5,
  },
});

export default Header;