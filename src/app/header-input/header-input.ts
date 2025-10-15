import { TodoService } from './../todo-service';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-header-input',
  imports: [ReactiveFormsModule],
  templateUrl: './header-input.html',
  styleUrl: './header-input.css',
})
export class HeaderInput {
  fb = inject(FormBuilder);
  todoService = inject(TodoService);

  form = this.fb.nonNullable.group({
    todoText: [''],
  });

  addTodo() {
    const text = this.form.get('todoText')?.value.trim();
    if (!text) {
      alert('You must write something!');
      return;
    }
    this.todoService.addTodo(text);
    this.form.reset();
  }
}
