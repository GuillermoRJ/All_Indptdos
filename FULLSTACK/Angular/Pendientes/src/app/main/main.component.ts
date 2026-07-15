import { Component } from '@angular/core';
import { Task } from '../models/task';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-main',
  imports: [FormsModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
})
export class MainComponent {
  // Se definen los valores iniciales
  currentDate: Date = new Date();
  taskList: Task[] = [
    {
      title: 'Pendiente 1',
      description:
        'Descripción del Pendiente 1',
      date: new Date('01-01-2025'),
      status: false,
    }
  ];
  newTask: Task = {
    title: '',
    description: '',
    date: null,
    status: false,
  };
  // cambia de estado el check de la tarea
  onCheck(index: number) {
    this.taskList[index].status = !this.taskList[index].status;
  }

  checkStatus(task: Task): string {
    if (task.status && this.currentDate < task.date!) {
      return 'completed';
    } else if (this.currentDate > task.date!) {
      return 'reprogram';
    } else {
      return '';
    }
  }
  // formateo de fecha para mostrar
  showDate(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  // Manejar cambios en el input de fecha
  onDateChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.newTask.date = new Date(input.value);
  }
  // Funcio n para formatear la fecha en "yyyy-MM-dd"
  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
  // agrega la tarea a la lista de tareas
  addTask() {
    if (
      this.newTask.title != '' &&
      this.newTask.description != '' &&
      this.newTask.date &&
      new Date(this.newTask.date).getTime() > 0
    ) {
      this.taskList.push(this.newTask);
      this.setValues();
    } else alert('Es necesario completar todos los campos');
  }
  cancel() {
    this.setValues();
  }
  // resetea los valores
  setValues() {
    this.newTask = {
      title: '',
      description: '',
      date: null,
      status: false,
    };
  }
}
