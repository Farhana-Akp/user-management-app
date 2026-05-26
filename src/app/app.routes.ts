import { Routes } from '@angular/router';
import { Formcomponent } from './formcomponent/formcomponent';
import { Tablecomponent } from './tablecomponent/tablecomponent';
export const routes: Routes = [
    {path:'',component:Formcomponent},
     {path:'editpage/:id',component:Formcomponent},

    {path:'userlist',component:Tablecomponent}
];
