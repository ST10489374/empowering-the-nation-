import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const CourseDetailScreen = ({ route }) => {
  const { course } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.courseTitle}>{course.title}</Text>
        <Text style={styles.courseFee}>R{course.fee} • {course.duration}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Course Purpose</Text>
        <Text style={styles.sectionContent}>{course.purpose}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Course Content</Text>
        {course.content.map((item, index) => (
          <View key={index} style={styles.contentItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.contentText}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.noteContainer}>
        <Text style={styles.noteText}>
          💡 Discounts available for multiple course registrations!
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  header: {
    backgroundColor: '#F8F9FA',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E86AB',
    marginBottom: 5,
  },
  courseFee: {
    fontSize: 18,
    color: '#28A745',
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E86AB',
    marginBottom: 10,
  },
  sectionContent: {
    fontSize: 16,
    lineHeight: 24,
    color: '#495057',
  },
  contentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bullet: {
    fontSize: 16,
    color: '#2E86AB',
    marginRight: 8,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 22,
    color: '#495057',
    flex: 1,
  },
  noteContainer: {
    backgroundColor: '#FFF3CD',
    padding: 15,
    borderRadius: 5,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
    marginTop: 10,
  },
  noteText: {
    color: '#856404',
    fontSize: 14,
  },
});

export default CourseDetailScreen;