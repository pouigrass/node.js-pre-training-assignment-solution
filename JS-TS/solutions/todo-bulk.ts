import { Todo, TodoStatus } from "./types";
import { createTodo } from "./todo-factory";

export function toggleAll(state: Todo[], completed: boolean): Todo[] {
  const toggledStatus = completed ? TodoStatus.COMPLETED : TodoStatus.PENDING;

  return state.map((todo) => ({
    ...todo,
    status: toggledStatus,
  }));
}

export function clearCompleted(state: Todo[]): Todo[] {
  return state.filter((todo) => todo.status !== TodoStatus.COMPLETED);
}

export function countByStatus(state: Todo[], status: TodoStatus): number {
  return state.reduce((counter, todo) => {
    if (todo.status === status) {
      return ++counter;
    } else {
      return counter;
    }
  }, 0);
}

/* const todo = [
  createTodo({ title: "Title 1" }),
  createTodo({ title: "Title 2" }),
];

const allCompleted = toggleAll(todo, true);
console.log(`\nAfter toggleAll(true):`);
console.log(allCompleted);

console.log(
  "Completed count:",
  countByStatus(allCompleted, TodoStatus.COMPLETED),
);

const withoutCompleted = clearCompleted(todo);
console.log(`\nAfter clearCompleted(todo):`);
console.log(withoutCompleted);

console.log(
  "Completed count:",
  countByStatus(withoutCompleted, TodoStatus.COMPLETED),
);
 */
