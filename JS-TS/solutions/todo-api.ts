import { InMemoryRepository } from "./repository";
import { Todo, NewTodo, TodoStatus } from "./types";

export class TodoNotFoundError extends Error {
  constructor(id: number) {
    super(`Todo with id = ${id} not found`);
    this.name = "TodoNotFoundError";
  }
}

export class TodoApi {
  private repo = new InMemoryRepository<Todo>();
  private nextId = 1;

  //Delay method
  private async simulateLatency(): Promise<void> {
    const delay = 300 + Math.floor(Math.random() * 301);
    await new Promise<void>((resolve) => setTimeout(resolve, delay));
  }

  async getAll(): Promise<Todo[]> {
    await this.simulateLatency();
    return this.repo.findAll();
  }

  async add(newTodo: NewTodo): Promise<Todo> {
    await this.simulateLatency();

    const todo: Todo = {
      id: this.nextId++,
      title: newTodo.title,
      description: newTodo.description,
      status: TodoStatus.PENDING,
      createdAt: new Date(),
    };

    return this.repo.add(todo);
  }

  async update(
    id: number,
    update: Partial<Omit<Todo, "id" | "createdAt">>,
  ): Promise<Todo> {
    await this.simulateLatency();

    const existing = this.repo.findById(id);
    if (!existing) {
      throw new TodoNotFoundError(id);
    }

    return this.repo.update(id, update);
  }

  async remove(id: number): Promise<void> {
    await this.simulateLatency();

    const existingTodo = this.repo.findById(id);
    if (!existingTodo) {
      throw new TodoNotFoundError(id);
    }

    this.repo.remove(id);
  }
}
