import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import CourseCard from '../components/CourseCard';
import { sixMonthCourses, sixWeekCourses } from '../data/coursesData';

const CoursesScreen = ({ route, navigation }) => {
  const { courseType } = route.params || { courseType: 'sixMonth' };
  
  const courses = courseType === 'sixMonth' ? sixMonthCourses : sixWeekCourses;
  const title = courseType === 'sixMonth' ? '6-Month Courses' : '6-Week Short Courses';

  const handleCoursePress = (course) => {
    navigation.navigate('CourseDetail', { course });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>
        {courseType === 'sixMonth' 
          ? 'Comprehensive skills training programs' 
          : 'Quick skills development courses'}
      </Text>
      
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CourseCard 
            course={item} 
            onPress={() => handleCoursePress(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E86AB',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#6C757D',
    textAlign: 'center',
    marginBottom: 20,
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default CoursesScreen;