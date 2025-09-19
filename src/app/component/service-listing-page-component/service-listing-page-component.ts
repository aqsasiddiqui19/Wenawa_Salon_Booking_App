import { Component, OnInit } from '@angular/core';
import { Service } from '../../models/service.model';
import { Data } from '../../services/data'; // <-- Make sure this path is correct
import { FormsModule, NgModel, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-service-listing-page-component',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './service-listing-page-component.html',
  styleUrls: ['./service-listing-page-component.css']
})

export class ServiceListingPageComponent implements OnInit {
  services: Service[] = [];
  hairServices: any[] = [];
  skinServices: any[] = [];
  nailServices: any[] = [];

  filteredServices: Service[] = [];
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Hair', 'Skin', 'Nail'];

  bookedServices: Service[] = [];
  totalPrice: number = 0;
  totalDuration: number = 0;
  bookingLimit: number = 3; // Max allowed bookings


  constructor(private data: Data, private router: Router,
  ) { }

  ngOnInit(): void {
    this.loadAllServices();
    this.loadHairServices();
    this.loadSkinServices();
    this.loadNailServices();

    const stored = sessionStorage.getItem('bookedServices');
    if (stored) {
      this.bookedServices = JSON.parse(stored);

      this.services.forEach(service => {
        const count = this.bookedServices.filter(b => b.id === service.id).length;
        service.count = count;
      });
      this.calculateTotals();
    }

  }

  loadAllServices() {
    this.data.getAllServices().subscribe((response: any[]) => {
      this.services = response;
      this.hairServices = this.services.filter(s => s.category === 'Hair');
      this.skinServices = this.services.filter(s => s.category === 'Skin');
      this.nailServices = this.services.filter(s => s.category === 'Nail');
    });
  }

  loadHairServices() {
    this.data.getHairServices().subscribe((response: any[]) => {
      console.log("Response:", response); 
      this.hairServices = response;
      this.filteredServices = this.services;
      console.log("Service categories:", this.services.map(s => s.category));

    });
  }

  loadSkinServices() {
    this.data.getSkinServices().subscribe((response: any[]) => {
      console.log("Response:", response);
      this.skinServices = response;
      this.filteredServices = this.services;
      console.log("Service categories:", this.services.map(s => s.category));

    });
  }

  loadNailServices() {
    this.data.getNailServices().subscribe((response: any[]) => {
      console.log("Response:", response);  // check karo structure
      this.nailServices = response;
      this.filteredServices = this.services;
      // Debug: show categories of all services
      console.log("Service categories:", this.services.map(s => s.category));

    });
  }

  filterServices(): void {
    console.log("Filtering with category:", this.selectedCategory);
    if (this.selectedCategory === 'All') {
      this.filteredServices = this.services;
    } else {
      this.filteredServices = this.services.filter(service =>
        service.category?.trim().toLowerCase() === this.selectedCategory.toLowerCase()
      );
    }
  }

  onCategoryChange(category: string) {
    console.log('Category clicked:', category);
    this.selectedCategory = category;
    this.filterServices();
    console.log('Filtered services:', this.filteredServices);
  }

  goToService(service: Service): void {
    this.router.navigate(['/services', service.id]);
  }

  bookService(service: Service) {
    const existing = this.bookedServices.find(s => s.id === service.id);

    if (existing) {
      if (existing.quantity! >= existing.limit) {
        alert(`Maximum ${existing.limit} bookings allowed for ${existing.name}`);
        return;
      }
      existing.quantity! += 1;
    } else {
      service.quantity = 1;
      this.bookedServices.push({ ...service }); 
    }

    sessionStorage.setItem('bookedServices', JSON.stringify(this.bookedServices));

    this.router.navigate(['/booking']);

  }


  unbookService(service: Service) {
    const existingIndex = this.bookedServices.findIndex(s => s.name === service.name);
    if (existingIndex > -1) {
      if (this.bookedServices[existingIndex].quantity > 1) {
        this.bookedServices[existingIndex].quantity -= 1;
      } else {
        this.bookedServices.splice(existingIndex, 1); // remove completely
      }
    }
    sessionStorage.setItem('bookedServices', JSON.stringify(this.bookedServices));
    this.calculateTotals();
  }

  calculateTotals() {
    this.totalPrice = this.bookedServices.reduce((sum, s) => sum + s.price, 0);
    this.totalDuration = this.bookedServices.reduce((sum, s) => sum + s.duration, 0);
  }

  clearBooking(): void {
    this.bookedServices = [];
    this.totalPrice = 0;
    this.totalDuration = 0;
    this.services.forEach(service => service.count = 0);
    sessionStorage.removeItem('bookedServices');
    console.log('All bookings cleared.');
  }

}

