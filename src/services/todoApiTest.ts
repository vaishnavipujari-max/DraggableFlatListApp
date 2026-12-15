import { Todo } from '../types/todo';

const API_URL = 'https://dummyjson.com/todos';

export const getTodos = async (): Promise<Todo[]> => {
  try {
    console.log('========== API REQUEST ==========');
    console.log('REQUEST METHOD: GET');
    console.log('REQUEST URL:', API_URL);

    const response = await fetch(API_URL);

    console.log('RESPONSE STATUS:', response.status);
    console.log('RESPONSE OK:', response.ok);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();

    console.log('RESPONSE DATA:', data);
    console.log('TOTAL TODOS:', data.todos.length);

    return data.todos;

  } catch (error) {
    console.error('GET TODOS API FAILED:', error);
    throw error;
  }
};