export type Todo = {
  readonly id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

export type TodoListResponse = {
  todos: Todo[];
  total: number;
  skip: number;
  limit: number;
};