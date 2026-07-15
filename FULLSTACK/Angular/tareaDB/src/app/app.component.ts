import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'tareaDB';

  isTextareaEnabled: boolean = false;
  blogText: string ="";

  footerDate: number = new Date().getFullYear();

  //VAlores selecionados
  selectedFont: string = "Arial";
  selectedSize: number = 12;
  selectedColor: string = "black";
  selectedLineHeight: number = 1.5;
  selectedLineAlign: string = "left";
  selectedLineDecoration: string = "none";

  //Habilitar textarea
  enableTextarea(): void {
    this.isTextareaEnabled = true;
  }

}
