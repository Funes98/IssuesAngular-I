import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Issue } from '../interface/issue';
import { ServiceService } from '../services/service.service';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-details',
  standalone:true,
  imports: [RouterLink,CommonModule],
  templateUrl: './details.component.html'
})
export class DetailsComponent implements OnInit {

  issue?: Issue;

  constructor(
    private route: ActivatedRoute,
    private service: ServiceService
  ) {}

  ngOnInit() {
  this.route.paramMap.subscribe(params => {
    const id = params.get('id');

    if (id) {
      this.service.getIssueId(id).subscribe((resp:any) => {
      this.issue = resp.issue;});

    }
  });
}

}
