export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

/**
 * In-memory task store. Kept intentionally simple so the reference app has no
 * external database dependency, which keeps the Cloud Agent environment free of
 * extra services and secrets.
 */
export class TodoStore {
  private todos: Todo[] = [];

  list(): Todo[] {
    return [...this.todos].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }

  add(title: string): Todo {
    const todo: Todo = {
      id: globalThis.crypto.randomUUID(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    this.todos.push(todo);
    return todo;
  }

  toggle(id: string): Todo | undefined {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) return undefined;
    todo.completed = !todo.completed;
    return todo;
  }

  remove(id: string): boolean {
    const before = this.todos.length;
    this.todos = this.todos.filter((t) => t.id !== id);
    return this.todos.length < before;
  }

  clear(): void {
    this.todos = [];
  }
}
