import { Component, OnInit  } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatToolbarModule } from '@angular/material/toolbar';
import { Task } from './task';
import { Observable } from 'rxjs';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TaskCard } from './task-card/task-card';

@Component({
  selector: 'app-root',
  imports: [MatToolbarModule, CommonModule, ReactiveFormsModule, TaskCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  
 tasks$!: Observable<any[]>;  // task ko store krne ke lia arry type ka variable create kiya
taskForm: FormGroup; // Form Group banaya

constructor(private taskservice: Task, private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
    });
  }

 ngOnInit() {
    this.tasks$ = this.taskservice.getTasks();  // ← Subscribe mat karo!
  }


  

  // Form submit hoga tab
  addTask() {
    if (this.taskForm.valid) {
      console.log(this.taskForm.value);
      alert('Task add hua: ' + this.taskForm.value.title);
      this.taskForm.reset();
    }
  }

  onDeleteTask(id: number) {
  console.log('Delete karo task ID:', id);
  alert('Task ' + id + ' delete hoga!');
}
}
