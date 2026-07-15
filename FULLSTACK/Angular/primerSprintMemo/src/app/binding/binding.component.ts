import { Component } from '@angular/core';
import { CheckboxControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'app-binding',
  imports: [],
  templateUrl: './binding.component.html',
  styleUrl: './binding.component.css',
})
export class BindingComponent {
  //variables
  img: string = '/img/Casa portada.webp';
  num1: number = 1;
  num2: number = 1;
  totalprice: number = 1500;
  price1: number = 200;
  price2: number = 200;
  price3: number = 200;
  price4: number = 200;
  price5: number = 200;

  menos(op: number): void {
    switch (op) {
      case 1:
        this.num1 = this.num1 - 1;
        this.totalprice = this.totalprice - 500;
        break;

      case 2:
        this.num2 = this.num2 - 1;
        this.totalprice = this.totalprice - 1000;
        break;
    }
  }

  mas(op: number): void {
    switch (op) {
      case 1:
        this.num1 = this.num1 + 1;
        this.totalprice = this.totalprice + 500;
        break;

      case 2:
        this.num2 = this.num2 + 1;
        this.totalprice = this.totalprice + 1000;
        break;
    }
  }

  photo(op: number): void {
    switch (op) {
      case 1:
        this.img = '/img/Casa portada.webp';
        break;

      case 2:
        this.img = '/img/recámara.webp';
        break;

      case 3:
        this.img = '/img/sala.webp';
        break;
    }
  }

  checkuno(): void {
    let element = document.getElementById('checkbox1') as HTMLInputElement;
    if (element.checked) {
      this.totalprice = this.totalprice + this.price1;
    } else {
      this.totalprice = this.totalprice - this.price1;
    }
  }
  checkdos(): void {
    let element = document.getElementById('checkbox2') as HTMLInputElement;
    if (element.checked) {
      this.totalprice = this.totalprice + this.price2;
    } else {
      this.totalprice = this.totalprice - this.price2;
    }
  }
  checktres(): void {
    let element = document.getElementById('checkbox3') as HTMLInputElement;
    if (element.checked) {
      this.totalprice = this.totalprice + this.price3;
    } else {
      this.totalprice = this.totalprice - this.price3;
    }
  }
  checkcuatro(): void {
    let element = document.getElementById('checkbox4') as HTMLInputElement;
    if (element.checked) {
      this.totalprice = this.totalprice + this.price4;
    } else {
      this.totalprice = this.totalprice - this.price4;
    }
  }
  checkcinco(): void {
    let element = document.getElementById('checkbox5') as HTMLInputElement;
    if (element.checked) {
      this.totalprice = this.totalprice + this.price5;
    } else {
      this.totalprice = this.totalprice - this.price5;
    }
  }
}
