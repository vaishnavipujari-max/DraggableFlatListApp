
import { Todo } from '../types/todo';

const API_URL = 'https://dummyjson.com/todos';

type TodoApiResponse = {
  todos: Todo[];
  total: number;
  skip: number;
  limit: number;
};

export const getTodos = async (): Promise<Todo[]> => {
  try {
    // API REQUEST
    console.log('\n========== API REQUEST ==========');
    console.log('URL:', API_URL);
    console.log('METHOD: GET');

    const headers = {
      Accept: 'application/json',
    };

    console.log('HEADERS:', headers);

    const response = await fetch(API_URL, {
      method: 'GET',
      headers,
    });

    // RESPONSE STATUS
    console.log('\n========== API RESPONSE STATUS ==========');
    console.log('STATUS:', response.status);
    console.log('STATUS TEXT:', response.statusText);
    console.log('SUCCESS:', response.ok);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    // RESPONSE BODY
    const responseData =
      (await response.json()) as TodoApiResponse;

    console.log('\n========== RESPONSE SUMMARY ==========');
    console.log('TOTAL:', responseData.total);
    console.log('SKIP:', responseData.skip);
    console.log('LIMIT:', responseData.limit);
    console.log('RECEIVED:', responseData.todos.length);

    // INDIVIDUAL TODO DETAILS
    console.log('\n========== TODO DETAILS ==========');

    responseData.todos.forEach((item) => {
      console.log({
        id: item.id,
        todo: item.todo,
        completed: item.completed,
        userId: item.userId,
      });
    });

    // COMPLETE RESPONSE
    console.log('\n========== COMPLETE API RESPONSE ==========');
    console.log(JSON.stringify(responseData, null, 2));

    console.log('\n========== API REQUEST COMPLETED ==========');

    return responseData.todos;
  } catch (error) {
    console.log('\n========== API REQUEST FAILED ==========');
    console.log('ERROR:', error);

    throw error;
  }
};

