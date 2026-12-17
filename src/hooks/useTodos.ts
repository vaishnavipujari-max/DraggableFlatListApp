import { useCallback, useEffect, useState } from 'react';
import { fetchTodos } from '../services/todoservice';
import type { Todo } from '../types/todo';

export type TodoLoadStatus = 'loading' | 'ready' | 'error';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [status, setStatus] = useState<TodoLoadStatus>('loading');
  const [requestId, setRequestId] = useState(0);

  const reload = useCallback(() => {
    setRequestId(current => current + 1);
  }, []);

  useEffect(() => {
    let active = true;
    setStatus('loading');

    fetchTodos()
      .then(next => {
        if (!active) {
          return;
        }
        setTodos(next);
        setStatus('ready');
      })
      .catch(() => {
        if (active) {
          setStatus('error');
        }
      });

    return () => {
      active = false;
    };
  }, [requestId]);

  return { todos, setTodos, status, reload };
}