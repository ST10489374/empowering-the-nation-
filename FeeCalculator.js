import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, StyleSheet, Alert } from 'react-native';
import { sixMonthCourses, sixWeekCourses } from '../data/coursesData';

const FeeCalculator = () => {
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [totalFee, setTotalFee] = useState(0);

  const allCourses = [...sixMonthCourses, ...sixWeekCourses];

  const toggleCourseSelection = (courseId) => {
    setSelectedCourses(prev => {
      if (prev.includes(courseId)) {
        return prev.filter(id => id !== courseId);
      } else {
        return [...prev, courseId];
      }
    });
  };

  const calculateTotal = () => {
    let subtotal = 0;
    selectedCourses.forEach(courseId => {
      const course = allCourses.find(c => c.id === courseId);
      if (course) subtotal += course.fee;
    });

    // Apply discounts
    let discount = 0;
    const courseCount = selectedCourses.length;
    
    if (courseCount === 2) discount = 0.05;
    else if (courseCount === 3) discount = 0.10;
    else if (courseCount > 3) discount = 0.15;

    const discountedAmount = subtotal * discount;
    const amountAfterDiscount = subtotal - discountedAmount;
    const vat = amountAfterDiscount * 0.15;
    const finalTotal = amountAfterDiscount + vat;

    setTotalFee(finalTotal);
  };

  const handleSubmit = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.email) {
      Alert.alert('Error', 'Please fill in all customer details');
      return;
    }

    if (selectedCourses.length === 0) {
      Alert.alert('Error', 'Please select at least one course');
      return;
    }

    calculateTotal();
    Alert.alert(
      'Quote Generated',
      `Thank you ${customerInfo.name}! Your quote has been generated. A consultant will contact you shortly.`
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>Customer Information</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={customerInfo.name}
        onChangeText={(text) => setCustomerInfo({...customerInfo, name: text})}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        keyboardType="phone-pad"
        value={customerInfo.phone}
        onChangeText={(text) => setCustomerInfo({...customerInfo, phone: text})}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        keyboardType="email-address"
        value={customerInfo.email}
        onChangeText={(text) => setCustomerInfo({...customerInfo, email: text})}
      />

      <Text style={styles.sectionTitle}>Select Courses</Text>
      
      {allCourses.map(course => (
        <TouchableOpacity
          key={course.id}
          style={[
            styles.courseItem,
            selectedCourses.includes(course.id) && styles.selectedCourse
          ]}
          onPress={() => toggleCourseSelection(course.id)}
        >
          <Text style={styles.courseText}>
            {course.title} - R{course.fee} ({course.duration})
          </Text>
          <Text style={styles.checkbox}>
            {selectedCourses.includes(course.id) ? '✓' : ''}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.calculateButton} onPress={calculateTotal}>
        <Text style={styles.calculateButtonText}>Calculate Total</Text>
      </TouchableOpacity>

      {totalFee > 0 && (
        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>Quoted Total Fee: R{totalFee.toFixed(2)}</Text>
          <Text style={styles.noteText}>(Includes VAT and applicable discounts)</Text>
        </View>
      )}

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Request Quote</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#2E86AB',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 5,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },
  courseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    borderRadius: 5,
    marginBottom: 8,
    backgroundColor: '#F8F9FA',
  },
  selectedCourse: {
    backgroundColor: '#E7F3FF',
    borderColor: '#2E86AB',
  },
  courseText: {
    flex: 1,
    fontSize: 14,
  },
  checkbox: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E86AB',
  },
  calculateButton: {
    backgroundColor: '#FFC107',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: 10,
  },
  calculateButtonText: {
    color: '#212529',
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalContainer: {
    backgroundColor: '#D4EDDA',
    padding: 15,
    borderRadius: 5,
    marginVertical: 10,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#155724',
    textAlign: 'center',
  },
  noteText: {
    fontSize: 12,
    color: '#155724',
    textAlign: 'center',
    marginTop: 5,
  },
  submitButton: {
    backgroundColor: '#28A745',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: 10,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FeeCalculator;