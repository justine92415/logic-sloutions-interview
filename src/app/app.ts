import { Component, inject, signal } from '@angular/core';
import { HeaderInput } from './header-input/header-input';
import { TodoList } from './todo-list/todo-list';
import { TodoService } from './todo-service';

@Component({
  selector: 'app-root',
  imports: [HeaderInput, TodoList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
