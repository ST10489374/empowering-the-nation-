import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CourseCard = ({ course, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardContent}>
        <Text style={styles.courseTitle}>{course.title}</Text>
        <Text style={styles.courseDuration}>{course.duration}</Text>
        <Text style={styles.courseFee}>R{course.fee}</Text>
        <Text style={styles.coursePurpose}>{course.purpose}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardContent: {
    padding: 15,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E86AB',
    marginBottom: 5,
  },
  courseDuration: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 5,
  },
  courseFee: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#28A745',
    marginBottom: 5,
  },
  coursePurpose: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 20,
  },
});

export default CourseCard;