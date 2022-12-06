import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MasterPageComponent } from './master-page/master-page.component';
import { HomeComponent } from './pages/home/home.component';

const routes: Routes = [
  {
    path:'',
    redirectTo:'/srilankan-cargo/home',
    pathMatch:'full'
  },
  {
    component:MasterPageComponent,
    path:'srilankan-cargo',
    children:[
      {
        component:HomeComponent,
        path:'home'
      }
    ]
  }
];




@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }





