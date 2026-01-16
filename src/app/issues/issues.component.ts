import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, NavigationEnd, Router } from '@angular/router';
import { ServiceService } from '../services/service.service';
import { Issue } from '../interface/issue';
import { filter } from 'rxjs';

@Component({
  selector: 'app-issues',
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './issues.component.html'
})
export class IssuesComponent implements OnInit{

  allIssues: Issue[] = [];
  issues: Issue[] = [];


  //inyecto el servicio en el componente
  constructor(private service: ServiceService,private router: Router) {}


  //REVISAR
  ngOnInit() {
  this.loadIssues();

      //refresco
      this.service.refreshIssues$.subscribe(() => {
        this.loadIssues();
      });

      //busqueda
      this.service.search$.subscribe(term => {
        this.applyFilter(term);
      });
  }


  //carga los datos de la api
  loadIssues() {
    this.service.getIssues().subscribe(response => {
      this.allIssues = response.issues;
      this.issues = response.issues;
    });
  }

  applyFilter(term: string) {
      if (!term) {
        this.issues = this.allIssues;
        return;
      }

      //lo pongo en minuscula
      const lowerTerm = term.toLowerCase();

      this.issues = this.allIssues.filter(issue =>
        issue.title.toLowerCase().includes(lowerTerm) ||
        issue.description.toLowerCase().includes(lowerTerm)
      );
  }

    //eliminar localmente
  deleteIssue(id: string) {
  this.service.deleteIssue(id).subscribe(() => {
    //la quito del array
    this.issues = this.issues.filter(i => i.id !== id);
  });
}



}
