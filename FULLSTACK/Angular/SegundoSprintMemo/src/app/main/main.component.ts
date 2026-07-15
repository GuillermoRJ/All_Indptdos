import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Item } from '../models/Item';

@Component({
  selector: 'app-main',
  imports: [FormsModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
})
export class MainComponent {

  fileName: string = ''; // Para mostrar el nombre del archivo
  imageSrc: string | null = null; // URL de la imagen para la previsualización

  newItem: Item = {
    type: '',
    image: '',
    name: '',
    description: '',
    price: null,
    quantity: 0  
  };
  tipo: string = 'Desayuno';

  item: Item [] = [
    {
      type: 'Desayuno',
      image: '/img/8.png',      
      name: 'Huevos Estrellados',
      description: 'Elegir cantidad.',
      price: 120,
      quantity: 2      
    },
    {
      type: 'Comida',
      image: '/img/11.png',      
      name: 'Filete con champiñones',
      description: 'Elegir termino de carne y complemento.',
      price: 120,
      quantity: 0,      
    },
    {
      type: 'Cena',
      image: '/img/14.png',
      name: 'Sincronizada',
      description: 'Elegir complemento',
      price: 120,
      quantity: 2,
    }
  ];

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input?.files && input.files.length > 0) {
      const file = input.files[0];
      this.fileName = file.name;

      const reader = new FileReader();
      reader.onload = () => {
        this.imageSrc = reader.result as string;
        this.newItem.image = this.imageSrc;
      };
      reader.readAsDataURL(file);
    } else {
      this.fileName = '';
      this.imageSrc = null;
      this.newItem.image = '';
    }
  }

  notificaCambio(mitipo: string) {
    this.tipo = mitipo;
    console.log('selecionaste: ' + mitipo);
  }
  
  cancel() {
    this.newItem = {
      name: '',
      description: '',
      price: null,
      quantity: 0,
      image: '',
      type: '',
    };
    this.fileName = '';
    this.imageSrc = '';
  }
  addItem() {
    if (
      this.newItem.name != '' &&
      this.newItem.description != '' &&
      this.newItem.price > 0
    ) {
      this.newItem.type = this.tipo;
      this.item.push(this.newItem);
      this.cancel();
    } else {
      alert('Rellena todos los campos');
    }
  }
  checkStatus(itemList: Item) {
    if (itemList.quantity > 0) {
      return 'Disponible';
    } else {
      return 'No Disponible';
    }
  }
}


