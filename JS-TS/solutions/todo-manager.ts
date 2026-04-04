import { TodoService } from "./todo-service";
import { TodoApi } from "./todo-api";
import { Todo } from "./types";

export class ToDoManager {
  private service = new TodoService(new TodoApi());
  private initialized = false;

  async init(): Promise<void> {
    if (this.initialized) {
      return;
    }

    await this.service.create("Buy milk", "2 liters");
    await this.service.create("Read TypeScript docs", "Facade pattern task");

    this.initialized = true;
  }

  async add(title: string, description = ""): Promise<void> {
    await this.service.create(title, description);
  }

  async complete(id: number): Promise<void> {
    await this.service.toggleStatus(id);
  }

  async list(): Promise<Todo[]> {
    return this.service.list();
  }
}
