
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ServiceService } from '../services/service.service';

@Component({
  selector: 'app-navbar',
  standalone:true,
  imports: [RouterLink,RouterLinkActive,FormsModule],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {

  searchTerm = '';

  constructor(private service: ServiceService) {}

  search() {
    this.service.setSearch(this.searchTerm);
  }

}
