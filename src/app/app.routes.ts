import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { IssuesComponent } from './issues/issues.component';
import { DetailsComponent } from './details/details.component';
import { EditComponent } from './edit/edit.component';

export const routes: Routes = [
{ path: '', component: HomeComponent },
{ path: 'issues', component: IssuesComponent,children:[
    {path: 'details/:id', component: DetailsComponent},
    {path: 'edit/:id', component: EditComponent},
    {path: 'add', component: EditComponent},
] },
];
