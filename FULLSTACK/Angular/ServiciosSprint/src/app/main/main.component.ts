import { Component } from '@angular/core';
import { AddButtonComponent } from "../add-button/add-button.component";
import { Image } from '../../../models/image.model';
import { ImgContainerComponent } from "../img-container/img-container.component";
import { NewimageFormComponent } from "../newimage-form/newimage-form.component";
import { ImgService } from '../../services/img.service';

@Component({
  selector: 'app-main',
  imports: [AddButtonComponent, ImgContainerComponent, NewimageFormComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {

  newImageModalId:number=1; //numera imgs desde el 1

  imgArray: Image[]=[]; //arreglo para guardarlas

  constructor(private imgService: ImgService){ //inyecta el uso del service

  }
  ngOnInit():void{
    this.imgArray = this.imgService.getImages() //contiene las imgs del service y lo guarda en imgArray
  }
}
