import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators ,ReactiveFormsModule} from '@angular/forms';
import { Userapi } from '../userapi';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-formcomponent',
  standalone:true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './formcomponent.html',
  styleUrl: './formcomponent.css',
})
export class Formcomponent implements OnInit {

addform!:FormGroup;
userid!:any;
users!:any;
ngOnInit(): void {
  
this.getform();
this.getapi();
}

constructor(private formbuilder:FormBuilder,private api:Userapi,private router:Router,private active:ActivatedRoute){}





getform():void{

  this.addform=this.formbuilder.group({

    id:['',[Validators.required,Validators.pattern('^[0-9]+$')]],
    name:['',[Validators.required,Validators.pattern('^[a-zA-z ]+$'),Validators.minLength(3),Validators.maxLength(30)]],
    email:['',[Validators.required,Validators.email,Validators.pattern('^[a-zA-Z0-9_%+-]+@gmail\\.com$')]],
    phone:['',[Validators.required,Validators.pattern('^[0-9]{10}$')]],
    password:['',[Validators.required,Validators.pattern('^[a-zA-z0-9_+&%#@=]+$')]],
    confirm:['',Validators.required],
    gender:['',Validators.required],
    skills:['',Validators.required],
    address:['',[Validators.required,Validators.minLength(5),Validators.maxLength(100)]],
    birth:['',[Validators.required,Validators.pattern('^[0-9/-]+$')]]


  })
}

  adduser():void
  {
    
    this.api.userlist.push({


      id:this.addform.value.id,
      name:this.addform.value.name,
      email:this.addform.value.email,
      phone:this.addform.value.phone,
      password:this.addform.value.password,
      confirm:this.addform.value.confirm,
      gender:this.addform.value.gender,
      skills:this.addform.value.skills,
      address:this.addform.value.address,
      birth:this.addform.value.birth

    });

    if(this.addform.value)
    {
      this.addform.reset();
    }
  }


  edit():void{

   this.router.navigate(['/userlist']);
  }


  getapi():void{

    this.active.paramMap.subscribe(params=>{
      this.userid=Number(params.get('id'));

      this.users=this.api.userlist.find(x=>Number(x.id)===this.userid);

      this.api.userlist.splice(this.users,1);
     
      if(this.users)
      {
        this.addform.patchValue(this.users);
      }
    });
  }

  }



