import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})



export class Home {
  constructor(private router: Router) {}

  goToServices() {
    this.router.navigate(['/services']);
  }

    goToBookings() {
    this.router.navigate(['/booking']);
  }


      goToStylists() {
    this.router.navigate(['/stylists']);
  }
}