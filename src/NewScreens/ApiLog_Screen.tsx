
import React, { useCallback, useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  SafeAreaView,
} from 'react-native';

import { getTodos } from '../services/todoApi';
import type { Todo } from '../types/todo';

const API_URL = 'https://dummyjson.com/todos';

const ApiLogScreen = () => {

  // STATES
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [logs, setLogs] = useState<string[]>([]);

  // ADD LOG AND PRINT IN TERMINAL
  const addLog = useCallback((message: string) => {

    console.log(message);

    setLogs(previousLogs => [
      ...previousLogs,
      message,
    ]);

  }, []);

  // API CALL FUNCTION
  const fetchTodoData = useCallback(async () => {

    try {

      setLoading(true);
      setError('');
      setLogs([]);
      setTodos([]);

      console.log('\n========== API LOGGING SCREEN ==========');

      // REQUEST LOGS
      addLog('1. API REQUEST STARTED');
      addLog('2. API METHOD: GET');
      addLog(`3. API URL: ${API_URL}`);

      console.log('\n========== API REQUEST ==========');

      // CALL API
      const result: Todo[] = await getTodos();

      console.log('\n========== API RESPONSE ==========');

      // RESPONSE LOGS
      addLog('4. API RESPONSE RECEIVED');
      addLog(`5. TOTAL TODOS: ${result.length}`);

      // COMPLETE RESPONSE
      addLog('6. COMPLETE API RESPONSE:');

      console.log(
        'COMPLETE RESPONSE DATA:',
        JSON.stringify(result, null, 2),
      );

      // INDIVIDUAL TODO DETAILS
      addLog('7. TODO DETAILS:');

      result.forEach((item, index) => {

        const message =
          `Todo ${index + 1}: ID=${item.id}, ` +
          `Title=${item.todo}, ` +
          `Completed=${item.completed}`;

        addLog(message);

      });

      // SAVE API RESPONSE
      setTodos(result);

      addLog('8. DATA STORED SUCCESSFULLY');
      addLog('9. API CALL COMPLETED SUCCESSFULLY');

      console.log('========== API SUCCESS ==========');

    } catch (err) {

      // ERROR HANDLING
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Something went wrong';

      setError(errorMessage);

      addLog('========== API ERROR ==========');

      addLog(`API REQUEST FAILED: ${errorMessage}`);

      console.error('API ERROR DETAILS:', err);

    } finally {

      // STOP LOADING
      setLoading(false);

      addLog('10. API REQUEST FINISHED');

      console.log('====================================\n');

    }

  }, [addLog]);

  // CALL API WHEN SCREEN OPENS
  useEffect(() => {

    console.log('ApiLogScreen Mounted');

    fetchTodoData();

  }, [fetchTodoData]);

  // UI
  return (

    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <Text style={styles.heading}>
        API Logging Screen
      </Text>

      <Text style={styles.subtitle}>
        API Request and Response Monitoring
      </Text>

      {/* API BUTTON */}
      <TouchableOpacity
        style={[
          styles.button,
          loading && styles.disabledButton,
        ]}
        onPress={fetchTodoData}
        disabled={loading}
      >

        <Text style={styles.buttonText}>
          {loading ? 'Calling API...' : 'Call API Again'}
        </Text>

      </TouchableOpacity>

      {/* LOADING */}
      {loading && (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={styles.loader}
        />
      )}

      {/* ERROR */}
      {error !== '' && (
        <Text style={styles.error}>
          API Error: {error}
        </Text>
      )}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >

        {/* API LOGS */}
        <Text style={styles.sectionHeading}>
          API Execution Logs
        </Text>

        <View style={styles.logContainer}>

          {logs.length === 0 ? (

            <Text style={styles.emptyText}>
              Waiting for API call...
            </Text>

          ) : (

            logs.map((log, index) => (

              <Text
                key={index}
                style={styles.logText}
              >
                {log}
              </Text>

            ))

          )}

        </View>

        {/* API RESPONSE */}
        <Text style={styles.sectionHeading}>
          API Response Data
        </Text>

        <Text style={styles.info}>
          Total Todos: {todos.length}
        </Text>

        {todos.map(item => (

          <View
            key={item.id}
            style={styles.card}
          >

            <Text style={styles.todoId}>
              ID: {item.id}
            </Text>

            <Text style={styles.todoText}>
              {item.todo}
            </Text>

            <Text style={styles.status}>
              Status: {item.completed ? 'Completed' : 'Pending'}
            </Text>

            <Text style={styles.userId}>
              User ID: {item.userId}
            </Text>

          </View>

        ))}

      </ScrollView>

    </SafeAreaView>

  );
};

export default ApiLogScreen;


// STYLES
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    paddingHorizontal: 16,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1C1C1E',
    textAlign: 'center',
    marginTop: 15,
  },

  subtitle: {
    fontSize: 13,
    color: '#808080',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 18,
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  loader: {
    margin: 15,
  },

  scroll: {
    flex: 1,
    marginTop: 15,
  },

  content: {
    paddingBottom: 30,
  },

  sectionHeading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 12,
    marginTop: 10,
  },

  logContainer: {
    backgroundColor: '#1E293B',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  logText: {
    color: '#A7F3D0',
    fontSize: 12,
    marginBottom: 8,
  },

  emptyText: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  info: {
    fontSize: 16,
    color: '#2563EB',
    marginBottom: 12,
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },

  todoId: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: 'bold',
  },

  todoText: {
    fontSize: 16,
    color: '#1C1C1E',
    marginVertical: 8,
  },

  status: {
    fontSize: 14,
    color: '#16A34A',
  },

  userId: {
    fontSize: 13,
    color: '#808080',
    marginTop: 5,
  },

  error: {
    color: '#DC2626',
    marginTop: 10,
    fontSize: 14,
  },

});
