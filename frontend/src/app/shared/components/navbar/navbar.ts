import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class Navbar {

  menuOpen = false;

  user = {
    name: 'Paulo Bueno',
    email: 'paulo@email.com'
  };

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

}