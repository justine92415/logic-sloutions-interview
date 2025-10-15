import { Injectable, signal } from '@angular/core';
import { ITodoItem } from './model';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todos = signal<ITodoItem[]>([]);
  todos$ = this.todos.asReadonly();

  addTodo(text: string) {
    this.todos.update((todos) => [
      ...todos,
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
      },
    ]);
  }

  toggleTodo(id: string) {
    this.todos.update((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  removeTodo(id: string) {
    this.todos.update((todos) => todos.filter((todo) => todo.id !== id));
  }
}
