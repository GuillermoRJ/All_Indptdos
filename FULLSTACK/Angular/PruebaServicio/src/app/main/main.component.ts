import { Component } from '@angular/core';
import { AddButtonComponent } from "../add-button/add-button.component";
import { ImgService } from '../services/img/img.service';
import { Image } from '../../../models/image.model';
import { ImgContainerComponent } from "../img-container/img-container.component";
import { NewimageFormComponent } from "../newimage-form/newimage-form.component";

@Component({
  selector: 'app-main',
  imports: [AddButtonComponent, ImgContainerComponent, NewimageFormComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {
  newImageModalID:number=1;

  imgArray: Image[]=[];

  constructor(private imgService: ImgService){

  }
  ngOnInit():void{
    this.imgArray = this.imgService.getImages()
  }
}
