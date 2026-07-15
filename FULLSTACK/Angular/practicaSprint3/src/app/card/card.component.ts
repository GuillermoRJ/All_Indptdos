import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Products } from '../models/Products';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input() p!: Products;

  @Output() showInfo = new EventEmitter<Products>();

  fnCallFather(): void {
    this.showInfo.emit(this.p);
  }
}
