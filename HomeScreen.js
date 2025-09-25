import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Header from '../components/Header';

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <Header />
      
      <View style={styles.content}>
        <Text style={styles.welcomeText}>
          Welcome to Empowering the Nation
        </Text>
        
        <Text style={styles.description}>
          Established in 2022, we provide skills training for domestic workers and gardeners 
          in Johannesburg. Our mission is to empower individuals with marketable skills 
          that enhance their employment opportunities and enable entrepreneurial ventures.
        </Text>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>100+</Text>
            <Text style={styles.statLabel}>Trained Individuals</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>7</Text>
            <Text style={styles.statLabel}>Courses Available</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Training Venues</Text>
          </View>
        </View>

        <View style={styles.menuContainer}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => navigation.navigate('Courses', { courseType: 'sixMonth' })}
          >
            <Text style={styles.menuButtonText}>6-Month Courses</Text>
            <Text style={styles.menuButtonSubtext}>Comprehensive Skills Training</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => navigation.navigate('Courses', { courseType: 'sixWeek' })}
          >
            <Text style={styles.menuButtonText}>6-Week Short Courses</Text>
            <Text style={styles.menuButtonSubtext}>Quick Skills Development</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => navigation.navigate('FeeCalculator')}
          >
            <Text style={styles.menuButtonText}>Calculate Fees</Text>
            <Text style={styles.menuButtonSubtext}>Get a Quote</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => navigation.navigate('Contact')}
          >
            <Text style={styles.menuButtonText}>Contact Us</Text>
            <Text style={styles.menuButtonSubtext}>Get in Touch</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E86AB',
    textAlign: 'center',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#495057',
    textAlign: 'center',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
    padding: 15,
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E86AB',
  },
  statLabel: {
    fontSize: 12,
    color: '#6C757D',
    textAlign: 'center',
  },
  menuContainer: {
    marginTop: 10,
  },
  menuButton: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E86AB',
    marginBottom: 5,
  },
  menuButtonSubtext: {
    fontSize: 14,
    color: '#6C757D',
  },
});

export default HomeScreen;