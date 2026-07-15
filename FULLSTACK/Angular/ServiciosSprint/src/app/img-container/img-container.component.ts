import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Image } from '../../../models/image.model';
import { ImgService } from 'C:/Users/Guillermo/Desktop/INADAPTADOS/FULLSTACK/Angular/ServiciosSprint/src/services/img.service';

@Component({
  selector: 'app-img-container',
  imports: [],
  templateUrl: './img-container.component.html',
  styleUrl: './img-container.component.css'
})
export class ImgContainerComponent {
 @Input() images!: Image[]
 @Output() reloadImgs= new EventEmitter<void>

 constructor(private imgService:ImgService){

 }
 
 deleteImage(id:number){
  this.imgService.deleteImageByID(id);
  this.reloadImgs.emit()
 }
}
