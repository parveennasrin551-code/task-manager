import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-task-card',
  imports: [],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
})
export class TaskCard {

   @Input() task: any;  // ← Parent se data aayega!
  @Output() deleteTask = new EventEmitter<number>();

  onDelete() {
    this.deleteTask.emit(this.task.id);
  }
}

