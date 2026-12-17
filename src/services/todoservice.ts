

import type { Todo, TodoListResponse } from '../types/todo';

const TODOS_ENDPOINT = 'https://dummyjson.com/todos';

export async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch(TODOS_ENDPOINT);
  if (!response.ok) {
    throw new Error('Unable to load todos');
  }
  const body = (await response.json()) as TodoListResponse;
  return body.todos.map(item => ({
    id: item.id,
    todo: item.todo,
    completed: item.completed,
    userId: item.userId,
  }));
}