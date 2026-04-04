import { TodoApi, TodoNotFoundError } from "./todo-api";
import { Todo, TodoStatus } from "./types";

export class TodoService {
  //dependency injection: service doesn't create TodoApi itself, but receives an instance from the outside when we are creating its instance
  constructor(private readonly api: TodoApi) {}

  async create(title: string, description = ""): Promise<Todo> {
    const trimmedTitle = title?.trim();

    if (!trimmedTitle) {
      throw new Error("Title is required");
    }

    if (trimmedTitle.length > 200) {
      throw new Error("Title is too long");
    }

    const trimmedDescription = description?.trim();

    return this.api.add({
      title: trimmedTitle,
      description: trimmedDescription,
    });
  }

  async toggleStatus(id: number): Promise<Todo> {
    if (!Number.isInteger(id) || id < 1) {
      throw new Error("Invalid id");
    }

    // Get the current task via API
    const all = await this.api.getAll();
    const todo = all.find((t) => t.id === id);

    if (!todo) {
      throw new TodoNotFoundError(id);
    }

    let nextStatus: TodoStatus;

    switch (todo.status) {
      case TodoStatus.PENDING:
        nextStatus = TodoStatus.IN_PROGRESS;
        break;
      case TodoStatus.IN_PROGRESS:
        nextStatus = TodoStatus.COMPLETED;
        break;
      case TodoStatus.COMPLETED:
      default:
        nextStatus = TodoStatus.PENDING;
        break;
    }

    return this.api.update(id, { status: nextStatus });
  }

  // Search by keyword in title and description (case-insensitive)
  async search(keyword: string): Promise<Todo[]> {
    const term = keyword?.trim().toLowerCase();

    if (!term) {
      throw new Error("Search keyword must not be empty");
    }

    const all = await this.api.getAll();

    return all.filter((todo) => {
      const title = todo.title.toLowerCase();
      const description = todo.description?.toLowerCase() ?? "";
      return title.includes(term) || description.includes(term);
    });
  }

  async list(): Promise<Todo[]> {
    return this.api.getAll();
  }
}
