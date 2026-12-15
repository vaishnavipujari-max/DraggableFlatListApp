
import React, { useEffect, useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { getTodos } from '../services/todoApi';
import { Todo } from '../types/todo';

const todoColors = [
  '#FFE0E0',
  '#E0F0FF',
  '#E0FFE0',
  '#FFF0CC',
  '#EEDFFF',
  '#FFE5CC',
];

const ScrollableScreen = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        console.log('SCROLLABLE API REQUEST');

        const response = await getTodos();

        console.log('SCROLLABLE API RESPONSE:', response.length);

        setTodos(response);
      } catch (error) {
        console.log('API ERROR:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Scrollable Screen</Text>
        <Text style={styles.subtitle}>
          Scroll up and down to see all todos
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        {todos.map((item, index) => {
          const backgroundColor =
            todoColors[index % todoColors.length];

          return (
            <View
              key={item.id}
              style={[styles.card, { backgroundColor }]}
            >
              <Text style={styles.todoId}>
                Todo ID: {item.id}
              </Text>

              <Text style={styles.todoText}>
                {item.todo}
              </Text>

              <Text style={styles.status}>
                {item.completed ? 'Completed' : 'Pending'}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ScrollableScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    padding: 16,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },

  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  card: {
    minHeight: 110,
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    justifyContent: 'center',
  },

  todoId: {
    fontSize: 12,
    color: '#555555',
    marginBottom: 8,
  },

  todoText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
    marginBottom: 8,
  },

  status: {
    fontSize: 13,
    color: '#444444',
  },
});
