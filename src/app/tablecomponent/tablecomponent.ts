import { Component, ValueProvider } from '@angular/core';
import { Userapi } from '../userapi';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-tablecomponent',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './tablecomponent.html',
  styleUrl: './tablecomponent.css',
})
export class Tablecomponent {

  userarray:any[]=[];

constructor(private api:Userapi,private router:Router){


    this.userarray=this.api.userlist;

}

   
   edituser(id:number):void
   {
    
    this.router.navigate(['/editpage',id]);
      
   }


   add():void{

    this.router.navigate(['']);
   }
  }
  