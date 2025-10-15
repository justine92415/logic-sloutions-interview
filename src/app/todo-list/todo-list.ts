import { TodoService } from './../todo-service';
import { Component, inject } from '@angular/core';
import { TodoItem } from '../todo-item/todo-item';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoList {
  todoService = inject(TodoService);
  todos = this.todoService.todos$;
}
