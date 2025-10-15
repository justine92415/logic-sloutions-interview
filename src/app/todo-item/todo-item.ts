import { Component, inject, input } from '@angular/core';
import { TodoService } from '../todo-service';
import { ITodoItem } from '../model';

@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  todoService = inject(TodoService);
  todoItem = input.required<ITodoItem>();

  onToggleTodoHandler() {
    this.todoService.toggleTodo(this.todoItem().id);
  }

  onRemoveTodoHandler(event: MouseEvent) {
    event.stopPropagation();
    this.todoService.removeTodo(this.todoItem().id);
  }
}
