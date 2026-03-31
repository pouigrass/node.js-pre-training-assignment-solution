import { Todo } from "./types";
import { createTodo } from "./todo-factory";
import { TodoStatus } from "./types";

export function addTodo(state: Todo[], todo: Todo): Todo[] {
  return [...state, todo];
}

export function updateTodo(
  state: Todo[],
  id: number,
  update: Partial<Omit<Todo, "id" | "createdAt">>,
): Todo[] {
  const index = state.findIndex((todo) => todo.id === id);

  if (index === -1) {
    throw new Error(`Todo with id = ${id} not found`);
  }

  const updatedTodo: Todo = {
    ...state[index],
    ...update,
  };

  return [...state.slice(0, index), updatedTodo, ...state.slice(index + 1)];
}

export function removeTodo(state: Todo[], id: number): Todo[] {
  const index = state.findIndex((todo) => todo.id === id);

  if (index === -1) {
    throw new Error(`Todo with id = ${id} not found`);
  }

  return [...state.slice(0, index), ...state.slice(index + 1)];
}

export function getTodo(state: Todo[], id: number): Todo | undefined {
  return state.find((todo) => todo.id === id);
}

/* const state: [] = [];
const todo = createTodo({ title: "Write tests" });
console.log(todo);
const state2 = addTodo(state, todo);
console.log(state2);
const state3 = updateTodo(state2, todo.id, { status: TodoStatus.COMPLETED });
console.log(state3);
 */