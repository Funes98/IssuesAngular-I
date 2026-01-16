import { Component, OnInit } from '@angular/core';
import { Issue } from '../interface/issue';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ServiceService } from '../services/service.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit',
  standalone:true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './edit.component.html'
})
export class EditComponent implements OnInit {

  issue: Issue = {
    id: '',
    title: '',
    description: '',
    status: 'abierta'
  };

  isEditMode = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: ServiceService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      //editar
      this.isEditMode = true;

      this.service.getIssueId(id).subscribe((resp:any) => {
        this.issue = resp.issue;
      });

    } else {
      //crear
      this.isEditMode = false;
    }
  }

  save() {
    if (this.isEditMode) {
      this.service.updateIssue(this.issue.id, this.issue)
        .subscribe(() => this.router.navigate(['/issues']));
    } else {
      this.service.createIssue(this.issue)
        .subscribe(() => this.router.navigate(['/issues']));
    }
  }
}
