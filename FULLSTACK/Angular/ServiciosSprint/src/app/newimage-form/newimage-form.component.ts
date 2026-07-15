import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ImgService } from 'C:/Users/Guillermo/Desktop/INADAPTADOS/FULLSTACK/Angular/ServiciosSprint/src/services/img.service'; 
declare var $:any //pa q jale el .modal line43

@Component({
  selector: 'app-newimage-form',
  imports: [],
  templateUrl: './newimage-form.component.html',
  styleUrl: './newimage-form.component.css'
})
export class NewimageFormComponent {
  @Input() modalID!:number
  imageUrl:string | null ='';
  imageName:string=''
  @Output() reloadImg=new EventEmitter<void>

  constructor(private imgService: ImgService){
  }

  onFileSelected(event: any){
    const file = event.target.files[0];
    if(file){
      const reader = new FileReader();
      reader.onload = () => {
        this.imageUrl = reader.result as string;
        this.imageName = file.name;
      };
      reader.readAsDataURL(file);
    }
  }

  saveImage(){
    if (!this.imageUrl || !this.imageName){
      alert('Selecciona una imagen antes de guardar.');
      return;
    }

    this.imgService.saveImage(this.imageName, this.imageUrl);
    this.loadImages();
    this.imageUrl = null;
    this,this.imageName = '';

    $(`#${this.modalID}`).modal('hide')
  }

  loadImages(){
    this.reloadImg.emit();
  }
}
