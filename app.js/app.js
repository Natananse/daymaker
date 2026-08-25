import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';

export default function App() {
  const [input, setInput] = useState('');
  const [tasksByDate, setTasksByDate] = useState({}); // { '2026-08-25': ['task1', 'task2'] }
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const addTask = () => {
    if (input.trim() === '') return;
    setTasksByDate(prev => ({
      ...prev,
      [selectedDate]: [...(prev[selectedDate] || []), input],
    }));
    setInput('');
  };

  const markedDates = Object.keys(tasksByDate).reduce((acc, date) => {
    acc[date] = {
      marked: true,
      dotColor: '#9b59b6',
      ...(date === selectedDate && { selected: true, selectedColor: '#9b59b6' }),
    };
    return acc;
  }, {
    [selectedDate]: { selected: true, selectedColor: '#9b59b6' },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Calendar
        onDayPress={day => setSelectedDate(day.dateString)}
        markedDates={markedDates}
        theme={{
          calendarBackground: '#2f0b68',
          dayTextColor: 'white',
          monthTextColor: 'white',
          arrowColor: 'white',
          todayTextColor: '#c39bf0',
          selectedDayBackgroundColor: '#9b59b6',
          textDisabledColor: '#5c3d8f',
        }}
        style={styles.calendar}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="What would you like to add"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.button} onPress={addTask}>
          <Text style={{ color: 'white', fontSize: 20 }}>+</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>{selectedDate}</Text>
      <FlatList
        data={tasksByDate[selectedDate] || []}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.task}>• {item}</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2f0b68', padding: 20 },
  calendar: { borderRadius: 12, marginBottom: 10 },
  inputRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  input: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 40,
  },
  button: {
    marginLeft: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#9b59b6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: { color: 'white', marginTop: 10, fontWeight: 'bold' },
  task: { color: 'white', marginTop: 8 },
});