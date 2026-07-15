import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AyudaComponent } from './ayuda/ayuda.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';

export const routes: Routes = [
    {path: 'home', component:HomeComponent},            //los paths se pueden llamar como sea
    {path: 'about', component:AboutComponent},
    {path: 'contacto', component:ContactComponent},
    {path: 'ayuda', component:AyudaComponent},
    {path: '', component:HomeComponent, pathMatch: 'full'},
    {path: '**', redirectTo: '/home'}

];
