import { Component } from '@angular/core';
import { MainComponent } from './main/main.component';
import { AddButtonComponent } from './add-button/add-button.component';

@Component({
  selector: 'app-root',
  imports: [MainComponent,AddButtonComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ServiciosSprint';
}
