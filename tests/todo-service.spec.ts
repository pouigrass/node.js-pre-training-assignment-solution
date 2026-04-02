import { TodoService } from "../JS-TS/solutions/todo-service";
import { TodoApi, TodoNotFoundError } from "../JS-TS/solutions/todo-api";
import { InMemoryRepository } from "../JS-TS/solutions/repository";
import { TodoStatus } from "../JS-TS/solutions/types";

describe("TodoService", () => {
  beforeEach(() => {
    jest.useFakeTimers(); //instant timer
    jest.spyOn(global, "setTimeout"); //creates a spy on the global setTimeout to later verify that it was called
  });

  afterEach(() => {
    jest.runOnlyPendingTimers(); //starts all timers that have not yet run
    jest.useRealTimers(); //turn off virtual time and return to normal time, otherwise, the next test would also have been on fake timers
    jest.restoreAllMocks(); //roll back all mocks so that the new testing starts from a scratch
  });

  it("successful creation of a todo", async () => {
    const api = new TodoApi();
    const service = new TodoService(api);

    const promise = service.create("  Buy milk  ", "  2 liters  ");
    await jest.runAllTimersAsync();
    const todo = await promise;

    expect(todo.id).toBe(1);
    expect(todo.title).toBe("Buy milk");
    expect(todo.description).toBe("2 liters");
    expect(todo.status).toBe(TodoStatus.PENDING);
    expect(setTimeout).toHaveBeenCalled();
  });

  it("toggling status", async () => {
    const api = new TodoApi();
    const service = new TodoService(api);

    const createPromise = service.create("Task");
    await jest.runAllTimersAsync();
    const created = await createPromise;

    const firstTogglePromise = service.toggleStatus(created.id);
    await jest.runAllTimersAsync();
    const inProgress = await firstTogglePromise;

    const secondTogglePromise = service.toggleStatus(created.id);
    await jest.runAllTimersAsync();
    const completed = await secondTogglePromise;

    const thirdTogglePromise = service.toggleStatus(created.id);
    await jest.runAllTimersAsync();
    const pendingAgain = await thirdTogglePromise;

    expect(inProgress.status).toBe(TodoStatus.IN_PROGRESS);
    expect(completed.status).toBe(TodoStatus.COMPLETED);
    expect(pendingAgain.status).toBe(TodoStatus.PENDING);
  });

  it("search returns matching items", async () => {
    const api = new TodoApi();
    const service = new TodoService(api);

    const create1 = service.create("Buy milk", "From local shop");
    const create2 = service.create("Read book", "Milk and honey notes");
    const create3 = service.create("Walk dog", "Evening routine");

    await jest.runAllTimersAsync();
    await Promise.all([create1, create2, create3]);

    const searchPromise = service.search("  MILK ");
    await jest.runAllTimersAsync();
    const result = await searchPromise;

    expect(result).toHaveLength(2);
    expect(result.map((item) => item.title).sort()).toEqual([
      "Buy milk",
      "Read book",
    ]);
  });

  it("error is thrown when updating non-existing id", async () => {
    const api = new TodoApi();
    const service = new TodoService(api);

    const assertion = expect(service.toggleStatus(999)).rejects.toBeInstanceOf(
      TodoNotFoundError,
    );

    await jest.runAllTimersAsync();
    await assertion;
  });

  it("validates incorrect input", async () => {
    const api = new TodoApi();
    const service = new TodoService(api);

    await expect(service.create("   ")).rejects.toThrow("Title is required");
    await expect(service.create("a".repeat(201))).rejects.toThrow(
      "Title is too long",
    );
    await expect(service.search("   ")).rejects.toThrow(
      "Search keyword must not be empty",
    );
  });
});

describe("InMemoryRepository", () => {
  type Entity = { id: number; name: string; done?: boolean };

  it("adds, updates, finds and removes entities", () => {
    const repo = new InMemoryRepository<Entity>();

    const added = repo.add({ id: 1, name: "first", done: false });
    expect(added).toEqual({ id: 1, name: "first", done: false });

    const updated = repo.update(1, { name: "updated", done: true });
    expect(updated).toEqual({ id: 1, name: "updated", done: true });

    expect(repo.findById(1)).toEqual({
      id: 1,
      name: "updated",
      done: true,
    });

    const snapshot = repo.findAll();
    snapshot.push({ id: 2, name: "external" });

    expect(repo.findAll()).toHaveLength(1);

    repo.remove(1);
    expect(repo.findById(1)).toBeUndefined();
    expect(repo.findAll()).toEqual([]);
  });

  it("throws for update and remove when entity does not exist", () => {
    const repo = new InMemoryRepository<Entity>();

    // We pass a function, not a call, to the expected result.
    // If we write expect(repo.update(123, ...)), then repo.update will execute
    // immediately and an error will be thrown before Jest applies .toThrow().
    // The wrapper () => repo.update(...) allows Jest to call the function itself
    // inside expect() and correctly catch the synchronous throw for checks.
    expect(() => repo.update(123, { name: "missing" })).toThrow(
      "Entity with id = 123 not found",
    );
    expect(() => repo.remove(123)).toThrow("Entity with id = 123 not found");
  });
});
